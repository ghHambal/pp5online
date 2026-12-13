create or replace function public.asr_prayer_cancel_checkin(p_student_id integer)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_uid uuid := (select auth.uid());
  v_today date := (now() at time zone 'Asia/Bangkok')::date;
  v_checkin public.asr_prayer_checkins%rowtype;
begin
  if v_uid is null then
    raise exception 'authentication required' using errcode = '42501';
  end if;
  if p_student_id is null then
    raise exception 'student id is required';
  end if;

  select * into v_checkin
  from public.asr_prayer_checkins c
  where c.student_id = p_student_id
    and c.check_date = v_today
    and c.scanner_profile_id = v_uid
  for update;

  if not found then
    raise exception 'ไม่พบรายการวันนี้ที่คุณมีสิทธิ์ยกเลิก' using errcode = '42501';
  end if;

  if not exists (
    select 1
    from public.asr_prayer_access a
    where a.profile_id = v_uid
      and a.is_active
      and a.role_key = case when v_checkin.scope_type = 'dorm' then 'dorm_scanner' else 'color_scanner' end
      and a.scope_type = v_checkin.scope_type
      and a.scope_value = v_checkin.scope_value
  ) then
    raise exception 'สิทธิ์สแกนของรายการนี้ถูกถอนแล้ว' using errcode = '42501';
  end if;

  delete from public.asr_prayer_checkins c
  where c.id = v_checkin.id;

  insert into public.asr_prayer_audit_logs(actor_profile_id, action, details)
  values (
    v_uid,
    'checkin_cancelled',
    jsonb_build_object(
      'checkin_id', v_checkin.id,
      'student_id', v_checkin.student_id,
      'check_date', v_checkin.check_date,
      'round_key', v_checkin.round_key,
      'scope_type', v_checkin.scope_type,
      'scope_value', v_checkin.scope_value
    )
  );

  return jsonb_build_object('status', 'cancelled', 'student_id', v_checkin.student_id, 'check_date', v_today);
end;
$$;

revoke all on function public.asr_prayer_cancel_checkin(integer) from public, anon;
grant execute on function public.asr_prayer_cancel_checkin(integer) to authenticated;
