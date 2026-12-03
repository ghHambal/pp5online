-- Short-lived QR sessions let active council members record their own daily duty.
-- The server derives the student identity from auth.uid() and validates the
-- manager's permitted membership scope when creating each session.

create table if not exists public.council_daily_duty_qr_sessions (
  token uuid primary key default gen_random_uuid(),
  term_id bigint not null references public.council_terms(id) on delete cascade,
  duty_date date not null,
  duty_type text not null check (duty_type in ('assembly', 'dhuhr', 'asr')),
  allowed_membership_ids bigint[] not null check (cardinality(allowed_membership_ids) between 1 and 500),
  created_by_profile_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default (now() + interval '90 seconds')
);
create index if not exists council_daily_duty_qr_sessions_expiry_idx
  on public.council_daily_duty_qr_sessions (expires_at);
alter table public.council_daily_duty_qr_sessions enable row level security;
revoke all on public.council_daily_duty_qr_sessions from public, anon, authenticated;

create table if not exists public.council_daily_duty_qr_scans (
  id bigint generated always as identity primary key,
  token uuid not null references public.council_daily_duty_qr_sessions(token) on delete cascade,
  membership_id bigint not null references public.council_members(id) on delete cascade,
  result_status text not null check (result_status in ('checked_in', 'already_checked_in', 'status_preserved')),
  scanned_at timestamptz not null default now(),
  unique (token, membership_id)
);
create index if not exists council_daily_duty_qr_scans_token_idx
  on public.council_daily_duty_qr_scans (token, scanned_at desc);
alter table public.council_daily_duty_qr_scans enable row level security;
revoke all on public.council_daily_duty_qr_scans from public, anon, authenticated;

create or replace function public.create_council_daily_duty_qr(
  p_term_id bigint,
  p_duty_date date,
  p_duty_type text,
  p_membership_ids bigint[]
)
returns table(token uuid, expires_at timestamptz)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_ids bigint[];
  v_count integer;
begin
  if auth.uid() is null or p_term_id is null or p_duty_date is null
     or p_duty_type not in ('assembly', 'dhuhr', 'asr')
     or coalesce(cardinality(p_membership_ids), 0) not between 1 and 500 then
    raise exception 'invalid request' using errcode = '22023';
  end if;

  select array_agg(distinct cm.id order by cm.id), count(distinct cm.id)::integer
    into v_ids, v_count
  from unnest(p_membership_ids) requested(membership_id)
  join public.council_members cm
    on cm.id = requested.membership_id and cm.term_id = p_term_id and cm.status = 'active'
  where public.can_manage_council_daily_duty(p_term_id, cm.position_id);

  if v_count <> cardinality(p_membership_ids) then
    raise exception 'not authorized for one or more council members' using errcode = '42501';
  end if;

  return query
    insert into public.council_daily_duty_qr_sessions
      (term_id, duty_date, duty_type, allowed_membership_ids, created_by_profile_id)
    values (p_term_id, p_duty_date, p_duty_type, v_ids, auth.uid())
    returning council_daily_duty_qr_sessions.token, council_daily_duty_qr_sessions.expires_at;
end;
$$;
revoke all on function public.create_council_daily_duty_qr(bigint, date, text, bigint[]) from public, anon;
grant execute on function public.create_council_daily_duty_qr(bigint, date, text, bigint[]) to authenticated;

create or replace function public.submit_council_daily_duty_qr_checkin(p_token uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_session public.council_daily_duty_qr_sessions%rowtype;
  v_membership_id bigint;
  v_student_id bigint;
  v_full_name text;
  v_image_url text;
  v_attendance_status text;
  v_result text;
begin
  if auth.uid() is null or p_token is null then
    raise exception 'invalid request' using errcode = '22023';
  end if;

  select * into v_session
  from public.council_daily_duty_qr_sessions s
  where s.token = p_token and s.expires_at > now();
  if not found then
    raise exception 'QR หมดอายุแล้ว กรุณาขอ QR ใหม่จากผู้ดูแลเวร' using errcode = '22023';
  end if;

  select cm.id, st.id, st.full_name, st.image_url
    into v_membership_id, v_student_id, v_full_name, v_image_url
  from public.students st
  join public.council_members cm on cm.student_id = st.id
  where st.profile_id = auth.uid() and st.is_active = true
    and cm.term_id = v_session.term_id and cm.status = 'active'
    and cm.id = any(v_session.allowed_membership_ids)
  limit 1;
  if not found then
    raise exception 'สแกนได้เฉพาะสมาชิกสภาที่มีสถานะใช้งานและอยู่ในขอบเขต QR นี้' using errcode = '42501';
  end if;

  select d.status into v_attendance_status
  from public.council_daily_duty_attendance d
  where d.term_id = v_session.term_id and d.membership_id = v_membership_id
    and d.duty_date = v_session.duty_date and d.duty_type = v_session.duty_type;

  if not found then
    insert into public.council_daily_duty_attendance
      (term_id, membership_id, duty_date, duty_type, status, recorded_by_profile_id, updated_at)
    values (v_session.term_id, v_membership_id, v_session.duty_date, v_session.duty_type, 'present', auth.uid(), now())
    on conflict (term_id, membership_id, duty_date, duty_type) do nothing;
    if found then
      v_attendance_status := 'present';
      v_result := 'checked_in';
    else
      select d.status into v_attendance_status
      from public.council_daily_duty_attendance d
      where d.term_id = v_session.term_id and d.membership_id = v_membership_id
        and d.duty_date = v_session.duty_date and d.duty_type = v_session.duty_type;
      v_result := case when v_attendance_status = 'present' then 'already_checked_in' else 'status_preserved' end;
    end if;
  elsif v_attendance_status = 'present' then
    v_result := 'already_checked_in';
  else
    v_result := 'status_preserved';
  end if;

  insert into public.council_daily_duty_qr_scans (token, membership_id, result_status)
  values (p_token, v_membership_id, v_result)
  on conflict (token, membership_id) do update
    set result_status = excluded.result_status, scanned_at = now();

  return jsonb_build_object(
    'status', v_result,
    'attendance_status', v_attendance_status,
    'membership_id', v_membership_id,
    'student_name', v_full_name,
    'student_image_url', v_image_url,
    'duty_date', v_session.duty_date,
    'duty_type', v_session.duty_type
  );
end;
$$;
revoke all on function public.submit_council_daily_duty_qr_checkin(uuid) from public, anon;
grant execute on function public.submit_council_daily_duty_qr_checkin(uuid) to authenticated;

create or replace function public.get_council_daily_duty_qr_scans(p_token uuid)
returns table(
  membership_id bigint,
  student_name text,
  student_image_url text,
  result_status text,
  attendance_status text,
  scanned_at timestamptz
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null or p_token is null or not exists (
    select 1 from public.council_daily_duty_qr_sessions s
    where s.token = p_token and s.created_by_profile_id = auth.uid()
  ) then
    raise exception 'not authorized to view QR check-ins' using errcode = '42501';
  end if;

  return query
    select sc.membership_id, st.full_name, st.image_url, sc.result_status,
      d.status, sc.scanned_at
    from public.council_daily_duty_qr_scans sc
    join public.council_daily_duty_qr_sessions s on s.token = sc.token
    join public.council_members cm on cm.id = sc.membership_id
    join public.students st on st.id = cm.student_id
    left join public.council_daily_duty_attendance d
      on d.term_id = s.term_id and d.membership_id = sc.membership_id
      and d.duty_date = s.duty_date and d.duty_type = s.duty_type
    where sc.token = p_token
    order by sc.scanned_at desc;
end;
$$;
revoke all on function public.get_council_daily_duty_qr_scans(uuid) from public, anon;
grant execute on function public.get_council_daily_duty_qr_scans(uuid) to authenticated;
