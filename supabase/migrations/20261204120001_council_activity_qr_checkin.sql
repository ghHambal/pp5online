-- Temporary QR check-in sessions for approved council activities. Membership
-- scope and advisor authority are captured and revalidated inside RPCs.

create table if not exists public.council_activity_qr_sessions (
  token uuid primary key default gen_random_uuid(),
  activity_id bigint not null references public.council_activities(id) on delete cascade,
  allowed_membership_ids bigint[] not null check (cardinality(allowed_membership_ids) between 1 and 500),
  created_by_profile_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default (now() + interval '90 seconds')
);
create index if not exists council_activity_qr_sessions_expiry_idx
  on public.council_activity_qr_sessions (expires_at);
alter table public.council_activity_qr_sessions enable row level security;
revoke all on public.council_activity_qr_sessions from public, anon, authenticated;

create table if not exists public.council_activity_qr_scans (
  id bigint generated always as identity primary key,
  token uuid not null references public.council_activity_qr_sessions(token) on delete cascade,
  membership_id bigint not null references public.council_members(id) on delete cascade,
  result_status text not null check (result_status in ('checked_in', 'already_checked_in')),
  scanned_at timestamptz not null default now(),
  unique (token, membership_id)
);
create index if not exists council_activity_qr_scans_token_idx
  on public.council_activity_qr_scans (token, scanned_at desc);
alter table public.council_activity_qr_scans enable row level security;
revoke all on public.council_activity_qr_scans from public, anon, authenticated;

create or replace function public.create_council_activity_qr(
  p_activity_id bigint,
  p_membership_ids bigint[]
)
returns table(token uuid, expires_at timestamptz)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_activity public.council_activities%rowtype;
  v_ids bigint[];
  v_count integer;
begin
  if auth.uid() is null or p_activity_id is null
     or coalesce(cardinality(p_membership_ids), 0) not between 1 and 500 then
    raise exception 'invalid request' using errcode = '22023';
  end if;

  select * into v_activity
  from public.council_activities a
  where a.id = p_activity_id and a.status <> 'cancelled';
  if not found then
    raise exception 'ไม่พบกิจกรรมนี้หรือกิจกรรมถูกยกเลิกแล้ว' using errcode = '22023';
  end if;

  select array_agg(distinct cm.id order by cm.id), count(distinct cm.id)::integer
    into v_ids, v_count
  from unnest(p_membership_ids) requested(membership_id)
  join public.council_members cm
    on cm.id = requested.membership_id
   and cm.term_id = v_activity.term_id
   and cm.status = 'active'
  join public.council_positions cp on cp.id = cm.position_id
  join public.students st on st.id = cm.student_id and st.is_active = true
  where (v_activity.gender is null or cp.gender = v_activity.gender)
    and (cardinality(coalesce(v_activity.required_student_ids, '{}'::integer[])) = 0
      or cm.student_id = any(v_activity.required_student_ids))
    and public.can_manage_council_daily_duty(v_activity.term_id, cm.position_id);

  if v_count <> cardinality(p_membership_ids) then
    raise exception 'ไม่มีสิทธิ์สร้าง QR สำหรับสมาชิกหรือกิจกรรมบางรายการ' using errcode = '42501';
  end if;

  return query
    insert into public.council_activity_qr_sessions
      (activity_id, allowed_membership_ids, created_by_profile_id)
    values (p_activity_id, v_ids, auth.uid())
    returning council_activity_qr_sessions.token, council_activity_qr_sessions.expires_at;
end;
$$;
revoke all on function public.create_council_activity_qr(bigint, bigint[]) from public, anon;
grant execute on function public.create_council_activity_qr(bigint, bigint[]) to authenticated;

create or replace function public.submit_council_activity_qr_checkin(p_token uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_session public.council_activity_qr_sessions%rowtype;
  v_activity public.council_activities%rowtype;
  v_membership_id bigint;
  v_student_id integer;
  v_full_name text;
  v_image_url text;
  v_result text;
begin
  if auth.uid() is null or p_token is null then
    raise exception 'invalid request' using errcode = '22023';
  end if;

  select * into v_session
  from public.council_activity_qr_sessions s
  where s.token = p_token and s.expires_at > now();
  if not found then
    raise exception 'QR หมดอายุแล้ว กรุณาขอ QR ใหม่จากผู้ดูแลกิจกรรม' using errcode = '22023';
  end if;

  select * into v_activity
  from public.council_activities a
  where a.id = v_session.activity_id and a.status <> 'cancelled';
  if not found then
    raise exception 'กิจกรรมนี้สิ้นสุดหรือถูกยกเลิกแล้ว' using errcode = '22023';
  end if;

  select cm.id, st.id, st.full_name, st.image_url
    into v_membership_id, v_student_id, v_full_name, v_image_url
  from public.students st
  join public.council_members cm on cm.student_id = st.id
  join public.council_positions cp on cp.id = cm.position_id
  where st.profile_id = auth.uid() and st.is_active = true
    and cm.term_id = v_activity.term_id and cm.status = 'active'
    and cm.id = any(v_session.allowed_membership_ids)
    and (v_activity.gender is null or cp.gender = v_activity.gender)
    and (cardinality(coalesce(v_activity.required_student_ids, '{}'::integer[])) = 0
      or cm.student_id = any(v_activity.required_student_ids))
  limit 1;
  if not found then
    raise exception 'QR นี้ใช้ได้เฉพาะสมาชิกสภาที่อยู่ในรายชื่อกิจกรรม' using errcode = '42501';
  end if;

  insert into public.council_activity_attendance (activity_id, student_id, member_id)
  values (v_activity.id, v_student_id, v_membership_id)
  on conflict (activity_id, student_id) do nothing;
  v_result := case when found then 'checked_in' else 'already_checked_in' end;

  insert into public.council_activity_qr_scans (token, membership_id, result_status)
  values (p_token, v_membership_id, v_result)
  on conflict (token, membership_id) do update
    set result_status = excluded.result_status, scanned_at = now();

  return jsonb_build_object(
    'status', v_result,
    'activity_id', v_activity.id,
    'activity_title', v_activity.title,
    'activity_date', v_activity.activity_date,
    'student_name', v_full_name,
    'student_image_url', v_image_url,
    'membership_id', v_membership_id
  );
end;
$$;
revoke all on function public.submit_council_activity_qr_checkin(uuid) from public, anon;
grant execute on function public.submit_council_activity_qr_checkin(uuid) to authenticated;

create or replace function public.get_council_activity_qr_scans(p_token uuid)
returns table(
  membership_id bigint,
  student_id integer,
  student_name text,
  student_image_url text,
  result_status text,
  scanned_at timestamptz
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null or p_token is null or not exists (
    select 1 from public.council_activity_qr_sessions s
    where s.token = p_token and s.created_by_profile_id = auth.uid()
  ) then
    raise exception 'not authorized to view activity QR check-ins' using errcode = '42501';
  end if;

  return query
    select sc.membership_id, st.id, st.full_name, st.image_url, sc.result_status, sc.scanned_at
    from public.council_activity_qr_scans sc
    join public.council_activity_qr_sessions s on s.token = sc.token
    join public.council_members cm on cm.id = sc.membership_id
    join public.students st on st.id = cm.student_id
    where sc.token = p_token
    order by sc.scanned_at desc;
end;
$$;
revoke all on function public.get_council_activity_qr_scans(uuid) from public, anon;
grant execute on function public.get_council_activity_qr_scans(uuid) to authenticated;
