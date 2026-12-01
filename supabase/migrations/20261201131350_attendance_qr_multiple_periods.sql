-- Allow one attendance QR scan to record one or more selected class periods.
alter table public.attendance_checkin_qr_sessions
  add column session_numbers integer[];

update public.attendance_checkin_qr_sessions
set session_numbers = array[session_number]
where session_numbers is null;

alter table public.attendance_checkin_qr_sessions
  add constraint attendance_checkin_qr_sessions_session_numbers_check
    check (session_numbers is null or cardinality(session_numbers) between 1 and 8);

alter table public.attendance_checkin_qr_scans
  add column session_number integer;

update public.attendance_checkin_qr_scans s
set session_number = q.session_number
from public.attendance_checkin_qr_sessions q
where q.token = s.token and s.session_number is null;

alter table public.attendance_checkin_qr_scans
  alter column session_number set not null;

alter table public.attendance_checkin_qr_scans
  drop constraint attendance_checkin_qr_scans_pkey,
  add constraint attendance_checkin_qr_scans_pkey primary key (token, student_id, session_number);

-- Keep the original single-period RPC available for clients that still have an older page open.
create function public.create_attendance_checkin_qr(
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
  where session_number between 1 and 8;

  if v_session_numbers is null or cardinality(v_session_numbers) = 0
     or cardinality(v_session_numbers) <> cardinality(p_session_numbers) then
    raise exception 'เลือกคาบเรียนได้ตั้งแต่ 1 ถึง 8 เท่านั้น' using errcode = '22023';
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

create or replace function public.submit_attendance_qr_checkin(p_token uuid)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_uid uuid := auth.uid();
  v_student_id integer;
  v_qr public.attendance_checkin_qr_sessions%rowtype;
  v_class_name text;
  v_existing_status text;
  v_status text;
  v_session_number integer;
  v_any_updated boolean := false;
  v_all_already_checked_in boolean := true;
begin
  if v_uid is null then
    raise exception 'กรุณาเข้าสู่ระบบด้วยบัญชีนักเรียนก่อนเช็กชื่อ' using errcode = '42501';
  end if;
  select s.id into v_student_id
  from public.students s
  join public.profiles p on p.id = s.profile_id
  where s.profile_id = v_uid and p.role = 'student' and s.is_active is not false
  limit 1;
  if v_student_id is null then
    raise exception 'ไม่พบบัญชีนักเรียนที่เชื่อมกับบัญชีนี้' using errcode = '42501';
  end if;

  select * into v_qr
  from public.attendance_checkin_qr_sessions
  where token = p_token and expires_at > now()
  limit 1;
  if not found then
    raise exception 'QR เช็กชื่อหมดอายุหรือไม่ถูกต้อง กรุณาขอ QR ใหม่จากครู' using errcode = '22023';
  end if;

  if not exists (
    select 1 from public.class_students cs
    where cs.class_id in (v_qr.class_id, v_qr.display_class_id)
      and cs.student_id = v_student_id
      and cs.is_active is not false
  ) then
    raise exception 'บัญชีของคุณไม่ได้อยู่ในรายชื่อนักเรียนของห้องนี้' using errcode = '42501';
  end if;

  select c.class_name into v_class_name
  from public.classes c where c.id = v_qr.display_class_id;

  foreach v_session_number in array coalesce(v_qr.session_numbers, array[v_qr.session_number]) loop
    v_status := null;
    v_existing_status := null;
    insert into public.attendances (class_id, student_id, session_number, check_date, status)
    values (v_qr.class_id, v_student_id, v_session_number, v_qr.check_date, 'present')
    on conflict (class_id, student_id, session_number) do update
      set check_date = excluded.check_date, status = 'present'
      where public.attendances.check_date is distinct from excluded.check_date
         or public.attendances.status is null
         or public.attendances.status = 'absent'
    returning status into v_status;

    if v_status is null then
      select a.status into v_existing_status
      from public.attendances a
      where a.class_id = v_qr.class_id
        and a.student_id = v_student_id
        and a.session_number = v_session_number;
      if v_existing_status in ('present', 'late') then
        v_status := 'already_checked_in';
      else
        v_status := 'status_preserved';
      end if;
    else
      v_any_updated := true;
    end if;
    if v_status <> 'already_checked_in' then
      v_all_already_checked_in := false;
    end if;

    insert into public.attendance_checkin_qr_scans (token, student_id, session_number, attendance_status, scanned_at)
    select p_token, v_student_id, v_session_number, a.status, now()
    from public.attendances a
    where a.class_id = v_qr.class_id
      and a.student_id = v_student_id
      and a.session_number = v_session_number
    on conflict (token, student_id, session_number) do update
      set attendance_status = excluded.attendance_status,
          scanned_at = excluded.scanned_at;
  end loop;

  return jsonb_build_object(
    'status', case when v_any_updated then 'present'
                   when v_all_already_checked_in then 'already_checked_in'
                   else 'status_preserved' end,
    'class_name', v_class_name,
    'check_date', v_qr.check_date,
    'session_numbers', to_jsonb(v_qr.session_numbers)
  );
end;
$$;

create or replace function public.get_attendance_qr_session_scans(p_token uuid)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_uid uuid := auth.uid();
  v_scans jsonb;
begin
  if v_uid is null or not exists (
    select 1 from public.attendance_checkin_qr_sessions q
    where q.token = p_token and q.created_by = v_uid
  ) then
    raise exception 'คุณไม่มีสิทธิ์ดูผลการสแกน QR นี้' using errcode = '42501';
  end if;

  select coalesce(jsonb_agg(jsonb_build_object(
    'student_id', s.student_id,
    'session_number', s.session_number,
    'attendance_status', s.attendance_status
  ) order by s.scanned_at, s.session_number), '[]'::jsonb)
  into v_scans
  from public.attendance_checkin_qr_scans s
  where s.token = p_token;

  return v_scans;
end;
$$;

revoke all on function public.create_attendance_checkin_qr(integer, integer, integer[], date) from public, anon;
revoke all on function public.submit_attendance_qr_checkin(uuid) from public, anon;
revoke all on function public.get_attendance_qr_session_scans(uuid) from public, anon;
grant execute on function public.create_attendance_checkin_qr(integer, integer, integer[], date) to authenticated;
grant execute on function public.submit_attendance_qr_checkin(uuid) to authenticated;
grant execute on function public.get_attendance_qr_session_scans(uuid) to authenticated;
