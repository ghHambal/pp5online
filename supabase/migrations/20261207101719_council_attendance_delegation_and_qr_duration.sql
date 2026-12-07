-- Let each elected council president delegate attendance management within
-- their own gendered council, and let QR sessions use a chosen duration.

alter table public.council_members
  add column if not exists can_manage_attendance boolean not null default false;

create or replace function public.can_manage_council_daily_duty(p_term_id bigint, p_position_id bigint)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select coalesce(public.get_user_role() = 'admin', false)
    or exists (select 1 from public.profiles p where p.id = auth.uid() and p.is_also_admin)
    or exists (
      select 1 from public.teachers t
      join public.council_advisor_positions ap on ap.teacher_id = t.id
      where t.profile_id = auth.uid() and ap.position_id = p_position_id
    )
    or exists (
      select 1 from public.students s
      join public.council_members chair on chair.student_id = s.id
      join public.council_positions chair_position on chair_position.id = chair.position_id
      join public.council_members target_member on target_member.term_id = chair.term_id
      join public.council_positions target_position on target_position.id = target_member.position_id
      where s.profile_id = auth.uid()
        and chair.term_id = p_term_id and chair.status = 'active'
        and chair_position.is_elected and chair_position.gender = target_position.gender
        and target_member.position_id = p_position_id and target_member.status = 'active'
    )
    or exists (
      select 1 from public.students s
      join public.council_members manager on manager.student_id = s.id
      join public.council_positions manager_position on manager_position.id = manager.position_id
      join public.council_members target_member on target_member.term_id = manager.term_id
      join public.council_positions target_position on target_position.id = target_member.position_id
      where s.profile_id = auth.uid()
        and manager.term_id = p_term_id and manager.status = 'active'
        and manager.can_manage_attendance
        and manager_position.gender = target_position.gender
        and target_member.position_id = p_position_id and target_member.status = 'active'
    );
$$;
revoke all on function public.can_manage_council_daily_duty(bigint, bigint) from public, anon;
grant execute on function public.can_manage_council_daily_duty(bigint, bigint) to authenticated;

create or replace function public.set_council_member_attendance_manager(p_member_id bigint, p_value boolean)
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  v_is_admin boolean;
  v_is_authorized boolean;
begin
  if auth.uid() is null or p_member_id is null or p_value is null then
    raise exception 'invalid request' using errcode = '22023';
  end if;

  select coalesce(public.get_user_role() = 'admin', false)
      or exists (select 1 from public.profiles p where p.id = auth.uid() and p.is_also_admin)
    into v_is_admin;

  select exists (
    select 1
    from public.council_members target_member
    join public.council_positions target_position on target_position.id = target_member.position_id
    join public.students s on s.profile_id = auth.uid()
    join public.council_members chair on chair.student_id = s.id
      and chair.term_id = target_member.term_id and chair.status = 'active'
    join public.council_positions chair_position on chair_position.id = chair.position_id
      and chair_position.is_elected and chair_position.gender = target_position.gender
    where target_member.id = p_member_id and target_member.status = 'active'
  ) into v_is_authorized;

  if not v_is_admin and not v_is_authorized then
    raise exception 'only the same-gender council president or an administrator can manage this permission' using errcode = '42501';
  end if;

  update public.council_members
  set can_manage_attendance = p_value
  where id = p_member_id and status = 'active';
  if not found then
    raise exception 'active council member not found' using errcode = '22023';
  end if;
end;
$$;
revoke all on function public.set_council_member_attendance_manager(bigint, boolean) from public, anon;
grant execute on function public.set_council_member_attendance_manager(bigint, boolean) to authenticated;

create or replace function public.create_council_daily_duty_qr_with_duration(
  p_term_id bigint,
  p_duty_date date,
  p_duty_type text,
  p_membership_ids bigint[],
  p_duration_seconds integer,
  p_previous_token uuid default null
)
returns table(token uuid, expires_at timestamptz)
language plpgsql security definer set search_path = ''
as $$
declare
  v_ids bigint[];
  v_count integer;
  v_expires_at timestamptz;
begin
  if auth.uid() is null or p_term_id is null or p_duty_date is null
     or p_duty_type not in ('assembly', 'dhuhr', 'asr')
     or coalesce(cardinality(p_membership_ids), 0) not between 1 and 500
     or p_duration_seconds is null or p_duration_seconds not between 10 and 600 then
    raise exception 'invalid request' using errcode = '22023';
  end if;

  select array_agg(distinct cm.id order by cm.id), count(distinct cm.id)::integer
    into v_ids, v_count
  from unnest(p_membership_ids) requested(membership_id)
  join public.council_members cm
    on cm.id = requested.membership_id and cm.term_id = p_term_id and cm.status = 'active'
  where public.can_manage_council_daily_duty(p_term_id, cm.position_id);

  if coalesce(v_count, 0) <> cardinality(p_membership_ids) then
    raise exception 'not authorized for one or more council members' using errcode = '42501';
  end if;

  if p_previous_token is not null then
    update public.council_daily_duty_qr_sessions
    set expires_at = least(expires_at, now())
    where token = p_previous_token and created_by_profile_id = auth.uid();
    if not found then
      raise exception 'previous QR session not found' using errcode = '42501';
    end if;
  end if;

  v_expires_at := now() + make_interval(secs => p_duration_seconds);
  return query
    insert into public.council_daily_duty_qr_sessions
      (term_id, duty_date, duty_type, allowed_membership_ids, created_by_profile_id, expires_at)
    values (p_term_id, p_duty_date, p_duty_type, v_ids, auth.uid(), v_expires_at)
    returning council_daily_duty_qr_sessions.token, council_daily_duty_qr_sessions.expires_at;
end;
$$;
revoke all on function public.create_council_daily_duty_qr_with_duration(bigint, date, text, bigint[], integer, uuid) from public, anon;
grant execute on function public.create_council_daily_duty_qr_with_duration(bigint, date, text, bigint[], integer, uuid) to authenticated;

create or replace function public.create_council_activity_qr_with_duration(
  p_activity_id bigint,
  p_membership_ids bigint[],
  p_duration_seconds integer,
  p_previous_token uuid default null
)
returns table(token uuid, expires_at timestamptz)
language plpgsql security definer set search_path = ''
as $$
declare
  v_activity public.council_activities%rowtype;
  v_ids bigint[];
  v_count integer;
  v_expires_at timestamptz;
begin
  if auth.uid() is null or p_activity_id is null
     or coalesce(cardinality(p_membership_ids), 0) not between 1 and 500
     or p_duration_seconds is null or p_duration_seconds not between 10 and 600 then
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
    on cm.id = requested.membership_id and cm.term_id = v_activity.term_id and cm.status = 'active'
  join public.council_positions cp on cp.id = cm.position_id
  join public.students st on st.id = cm.student_id and st.is_active = true
  where (v_activity.gender is null or cp.gender = v_activity.gender)
    and (cardinality(coalesce(v_activity.required_student_ids, '{}'::integer[])) = 0
      or cm.student_id = any(v_activity.required_student_ids))
    and public.can_manage_council_daily_duty(v_activity.term_id, cm.position_id);

  if coalesce(v_count, 0) <> cardinality(p_membership_ids) then
    raise exception 'ไม่มีสิทธิ์สร้าง QR สำหรับสมาชิกหรือกิจกรรมบางรายการ' using errcode = '42501';
  end if;

  if p_previous_token is not null then
    update public.council_activity_qr_sessions
    set expires_at = least(expires_at, now())
    where token = p_previous_token and created_by_profile_id = auth.uid();
    if not found then
      raise exception 'previous QR session not found' using errcode = '42501';
    end if;
  end if;

  v_expires_at := now() + make_interval(secs => p_duration_seconds);
  return query
    insert into public.council_activity_qr_sessions
      (activity_id, allowed_membership_ids, created_by_profile_id, expires_at)
    values (p_activity_id, v_ids, auth.uid(), v_expires_at)
    returning council_activity_qr_sessions.token, council_activity_qr_sessions.expires_at;
end;
$$;
revoke all on function public.create_council_activity_qr_with_duration(bigint, bigint[], integer, uuid) from public, anon;
grant execute on function public.create_council_activity_qr_with_duration(bigint, bigint[], integer, uuid) to authenticated;
