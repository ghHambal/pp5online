-- Allow independent Asr scan windows and select a student's round from their roster.
alter table public.asr_prayer_settings
  drop constraint if exists asr_prayer_scan_windows_order;

alter table public.asr_prayer_settings
  add constraint asr_prayer_scan_windows_order check (
    commuter_scan_start < commuter_scan_end
    and dorm_scan_start < dorm_scan_end
  );

create or replace function public.asr_prayer_save_schedule(
  p_commuter_start text,
  p_commuter_end text,
  p_dorm_start text,
  p_dorm_end text
)
returns jsonb language plpgsql security definer set search_path = pg_catalog, public as $$
declare
  v_uid uuid := auth.uid();
  v_cs time;
  v_ce time;
  v_ds time;
  v_de time;
begin
  if v_uid is null then
    raise exception 'authentication required' using errcode = '42501';
  end if;
  if not public.asr_prayer_is_admin()
    and not exists (
      select 1 from public.asr_prayer_access a
      where a.profile_id = v_uid and a.is_active and a.role_key = 'delegate'
    )
  then
    raise exception 'not authorized to edit Asr schedule' using errcode = '42501';
  end if;

  begin
    v_cs := p_commuter_start::time;
    v_ce := p_commuter_end::time;
    v_ds := p_dorm_start::time;
    v_de := p_dorm_end::time;
  exception when others then
    raise exception 'เวลาไม่ถูกต้อง กรุณาใช้รูปแบบ HH:MM';
  end;

  if v_cs >= v_ce or v_ds >= v_de then
    raise exception 'เวลาเริ่มต้นต้องอยู่ก่อนเวลาปิดสแกนของแต่ละรอบ';
  end if;

  update public.asr_prayer_settings
  set commuter_scan_start = v_cs,
      commuter_scan_end = v_ce,
      dorm_scan_start = v_ds,
      dorm_scan_end = v_de,
      updated_by_profile_id = v_uid,
      updated_at = now()
  where id = 1;

  insert into public.asr_prayer_audit_logs(actor_profile_id, action, details)
  values(v_uid, 'schedule_updated', jsonb_build_object(
    'commuter_start', v_cs, 'commuter_end', v_ce,
    'dorm_start', v_ds, 'dorm_end', v_de
  ));

  return (select to_jsonb(s) - 'id' from public.asr_prayer_settings s where id = 1);
end $$;
revoke all on function public.asr_prayer_save_schedule(text, text, text, text) from public, anon;
grant execute on function public.asr_prayer_save_schedule(text, text, text, text) to authenticated;

create or replace function public.asr_prayer_scan(p_student_code text)
returns jsonb language plpgsql security definer set search_path = pg_catalog, public as $$
declare
  v_uid uuid := auth.uid();
  v_cfg public.asr_prayer_settings%rowtype;
  v_now time;
  v_day date;
  v_round text;
  v_scope_type text;
  v_scope_value text;
  v_student public.students%rowtype;
  v_checkin public.asr_prayer_checkins%rowtype;
begin
  if v_uid is null then
    raise exception 'authentication required' using errcode = '42501';
  end if;

  select * into v_cfg from public.asr_prayer_settings where id = 1;
  v_now := (now() at time zone 'Asia/Bangkok')::time;
  v_day := (now() at time zone 'Asia/Bangkok')::date;
  if v_day < v_cfg.tracking_started_on
    or (v_cfg.tracking_ends_on is not null and v_day > v_cfg.tracking_ends_on)
  then
    raise exception 'ระบบติดตามอัซรียังไม่เปิดใช้งานในวันนี้';
  end if;

  select * into v_student
  from public.students s
  where s.student_code = btrim(p_student_code) and s.is_active and s.gender = 'หญิง';
  if not found then
    raise exception 'ไม่พบนักเรียนหญิงที่ยังมีสถานะใช้งาน';
  end if;

  -- A student's active dorm roster determines which independently configured
  -- window applies, so overlapping times remain unambiguous.
  select d.name into v_scope_value
  from public.asr_prayer_dorm_roster r
  join public.asr_prayer_dorms d on d.id = r.dorm_id and d.is_active
  where r.student_id = v_student.id and r.is_active;

  if v_scope_value is not null then
    v_round := 'dorm';
    v_scope_type := 'dorm';
    if v_now < v_cfg.dorm_scan_start or v_now >= v_cfg.dorm_scan_end then
      raise exception 'ขณะนี้อยู่นอกช่วงเวลาสแกนของนักเรียนหอพัก';
    end if;
    if not exists (
      select 1 from public.asr_prayer_access a
      where a.profile_id = v_uid and a.is_active and a.role_key = 'dorm_scanner'
        and a.scope_type = 'dorm' and a.scope_value = v_scope_value
    ) then
      raise exception 'ไม่มีสิทธิ์สแกนนักเรียนหอนี้' using errcode = '42501';
    end if;
  else
    v_round := 'commuter';
    v_scope_type := 'color';
    if v_now < v_cfg.commuter_scan_start or v_now >= v_cfg.commuter_scan_end then
      raise exception 'ขณะนี้อยู่นอกช่วงเวลาสแกนของนักเรียนไปกลับ';
    end if;
    if nullif(btrim(v_student.house_color), '') is null or btrim(v_student.house_color) = '#N/A' then
      raise exception 'นักเรียนยังไม่ได้กำหนดสี กรุณาติดต่อผู้ดูแล';
    end if;
    v_scope_value := btrim(v_student.house_color);
    if not exists (
      select 1 from public.asr_prayer_access a
      where a.profile_id = v_uid and a.is_active and a.role_key = 'color_scanner'
        and a.scope_type = 'color' and a.scope_value = v_scope_value
    ) then
      raise exception 'ไม่มีสิทธิ์สแกนนักเรียนสีนี้' using errcode = '42501';
    end if;
  end if;

  insert into public.asr_prayer_checkins(student_id, check_date, round_key, scope_type, scope_value, scanner_profile_id)
  values(v_student.id, v_day, v_round, v_scope_type, v_scope_value, v_uid)
  on conflict(student_id, check_date) do nothing
  returning * into v_checkin;

  if v_checkin.id is null then
    select * into v_checkin
    from public.asr_prayer_checkins
    where student_id = v_student.id and check_date = v_day;
    return jsonb_build_object(
      'status', 'duplicate',
      'student', jsonb_build_object('id', v_student.id, 'student_code', v_student.student_code,
        'full_name', v_student.full_name, 'main_room', v_student.main_room, 'image_url', v_student.image_url),
      'round', v_checkin.round_key, 'scope_value', v_checkin.scope_value, 'recorded_at', v_checkin.recorded_at
    );
  end if;

  return jsonb_build_object(
    'status', 'saved',
    'student', jsonb_build_object('id', v_student.id, 'student_code', v_student.student_code,
      'full_name', v_student.full_name, 'main_room', v_student.main_room, 'image_url', v_student.image_url),
    'round', v_round, 'scope_value', v_scope_value, 'recorded_at', v_checkin.recorded_at
  );
end $$;
revoke all on function public.asr_prayer_scan(text) from public, anon;
grant execute on function public.asr_prayer_scan(text) to authenticated;
