-- Attendance session numbers can extend beyond period 8 in generated schedules.
alter table public.attendance_checkin_qr_sessions
  drop constraint attendance_checkin_qr_sessions_session_numbers_check,
  add constraint attendance_checkin_qr_sessions_session_numbers_check
    check (session_numbers is null or cardinality(session_numbers) between 1 and 32);

create or replace function public.create_attendance_checkin_qr(
  p_class_id integer,
  p_display_class_id integer,
  p_session_numbers integer[],
  p_check_date date
)
returns uuid
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_uid uuid := auth.uid();
  v_token uuid;
  v_session_numbers integer[];
begin
  if v_uid is null then
    raise exception 'กรุณาเข้าสู่ระบบก่อนสร้าง QR เช็กชื่อ' using errcode = '42501';
  end if;
  if p_class_id is null or p_display_class_id is null or p_session_numbers is null
     or p_check_date is null then
    raise exception 'ข้อมูลคาบเรียนสำหรับสร้าง QR ไม่ครบ' using errcode = '22023';
  end if;

  select array_agg(distinct session_number order by session_number)
  into v_session_numbers
  from unnest(p_session_numbers) as selected(session_number)
  where session_number > 0;

  if v_session_numbers is null or cardinality(v_session_numbers) = 0
     or cardinality(v_session_numbers) > 32
     or cardinality(v_session_numbers) <> cardinality(p_session_numbers) then
    raise exception 'ข้อมูลคาบเรียนไม่ถูกต้อง' using errcode = '22023';
  end if;

  if not exists (
    select 1
    from public.classes display_class
    join public.master_subjects ms on ms.id = display_class.course_id
    join public.teachers t on t.id = ms.teacher_id
    join public.profiles p on p.id = v_uid
    where display_class.id = p_display_class_id
      and (display_class.id = p_class_id or display_class.source_class_id = p_class_id)
      and (
        (p.role = 'teacher' and t.profile_id = v_uid)
        or p.role = 'admin'
        or coalesce(p.is_also_admin, false)
      )
  ) then
    raise exception 'คุณไม่มีสิทธิ์สร้าง QR สำหรับห้องเรียนนี้' using errcode = '42501';
  end if;

  insert into public.attendance_checkin_qr_sessions (
    class_id, display_class_id, session_number, session_numbers, check_date, created_by, expires_at
  ) values (
    p_class_id, p_display_class_id, v_session_numbers[1], v_session_numbers, p_check_date, v_uid,
    now() + interval '90 seconds'
  ) returning token into v_token;

  return v_token;
end;
$$;

revoke all on function public.create_attendance_checkin_qr(integer, integer, integer[], date) from public, anon;
grant execute on function public.create_attendance_checkin_qr(integer, integer, integer[], date) to authenticated;
