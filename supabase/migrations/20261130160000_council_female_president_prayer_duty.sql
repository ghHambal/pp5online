-- Let the active female council president set normal-prayer scanner duty and
-- a separate scan window for each school day, without changing teacher settings.
create or replace function public.is_council_female_president()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.students s
    join public.council_members cm on cm.student_id = s.id and cm.status = 'active'
    join public.council_terms ct on ct.id = cm.term_id and ct.status = 'active'
    join public.council_positions cp on cp.id = cm.position_id
    where s.profile_id = (select auth.uid())
      and cp.is_active is true
      and cp.is_elected is true
      and cp.gender = 'W'
  );
$$;
revoke all on function public.is_council_female_president() from public, anon, authenticated;

create or replace function public.set_council_prayer_scanner_duty(
  p_day text,
  p_student_ids bigint[],
  p_start_time text,
  p_end_time text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_term_id bigint;
  v_day text := p_day;
  v_start time;
  v_end time;
  v_ids bigint[];
  v_valid_count integer;
  v_roster_key text;
  v_start_key text;
  v_end_key text;
  v_current_value text;
  v_current_codes text[];
  v_preserved_codes text[];
  v_selected_codes text[];
  v_roster_codes text[];
begin
  if v_uid is null or not public.is_council_female_president() then
    raise exception 'เฉพาะประธานสภานักเรียนหญิงในวาระปัจจุบันเท่านั้นที่จัดเวรสแกนละหมาดได้'
      using errcode = '42501';
  end if;

  if v_day is null or v_day not in ('Sun', 'Mon', 'Tue', 'Wed', 'Thu') then
    raise exception 'วันจัดเวรไม่ถูกต้อง';
  end if;

  begin
    v_start := p_start_time::time;
    v_end := p_end_time::time;
  exception when others then
    raise exception 'กรุณาระบุเวลาในรูปแบบ HH:MM';
  end;
  if v_start >= v_end then
    raise exception 'เวลาเริ่มสแกนต้องอยู่ก่อนเวลาสิ้นสุด';
  end if;

  select ct.id into v_term_id
  from public.students s
  join public.council_members cm on cm.student_id = s.id and cm.status = 'active'
  join public.council_terms ct on ct.id = cm.term_id and ct.status = 'active'
  join public.council_positions cp on cp.id = cm.position_id
  where s.profile_id = v_uid and cp.is_active and cp.is_elected and cp.gender = 'W'
  order by ct.id desc
  limit 1;
  if v_term_id is null then
    raise exception 'ไม่พบประธานสภาหญิงในวาระปัจจุบัน' using errcode = '42501';
  end if;

  select coalesce(array_agg(distinct requested.id), '{}'::bigint[])
    into v_ids
  from unnest(coalesce(p_student_ids, '{}'::bigint[])) as requested(id)
  where requested.id is not null;

  select count(distinct s.id)::integer into v_valid_count
  from public.students s
  join public.council_members cm on cm.student_id = s.id
    and cm.term_id = v_term_id and cm.status = 'active'
  join public.council_positions cp on cp.id = cm.position_id
  where s.id = any(v_ids)
    and s.can_scan_prayer is true
    and cp.is_active is true
    and cp.gender = 'W'
    and lower(btrim(coalesce(s.gender, ''))) in ('หญิง', 'w', 'female', 'f');

  if v_valid_count <> cardinality(v_ids) then
    raise exception 'เลือกได้เฉพาะสมาชิกสภาหญิงในวาระปัจจุบันที่ได้รับสิทธิ์สแกนละหมาดแล้ว';
  end if;

  v_roster_key := 'prayerScanner' || v_day;
  v_start_key := 'prayerScan' || v_day || 'StartTime';
  v_end_key := 'prayerScan' || v_day || 'EndTime';
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_roster_key, 0));

  select sc.value into v_current_value
  from public.system_config sc
  where sc.key = v_roster_key
  for update;

  select coalesce(array_agg(code order by first_ordinal), '{}'::text[])
    into v_current_codes
  from (
    select btrim(parts.part) as code, min(parts.ordinality) as first_ordinal
    from pg_catalog.regexp_split_to_table(coalesce(v_current_value, ''), '[,[:space:]]+')
      with ordinality as parts(part, ordinality)
    where btrim(parts.part) <> ''
    group by btrim(parts.part)
  ) existing_codes;

  -- Preserve other scanner groups (including the male council) while replacing
  -- this active female council's assignments for the selected day.
  select coalesce(array_agg(existing.code order by existing.ordinality), '{}'::text[])
    into v_preserved_codes
  from unnest(v_current_codes) with ordinality as existing(code, ordinality)
  where not exists (
    select 1
    from public.students s
    join public.council_members cm on cm.student_id = s.id
      and cm.term_id = v_term_id and cm.status = 'active'
    join public.council_positions cp on cp.id = cm.position_id
    where s.student_code = existing.code
      and cp.is_active is true and cp.gender = 'W'
  );

  select coalesce(array_agg(s.student_code::text order by s.student_code), '{}'::text[])
    into v_selected_codes
  from public.students s
  where s.id = any(v_ids);

  select coalesce(array_agg(code order by first_ordinal), '{}'::text[])
    into v_roster_codes
  from (
    select btrim(item.code) as code, min(item.ordinality) as first_ordinal
    from unnest(coalesce(v_preserved_codes, '{}'::text[]) || coalesce(v_selected_codes, '{}'::text[]))
      with ordinality as item(code, ordinality)
    where btrim(item.code) <> ''
    group by btrim(item.code)
  ) deduplicated_codes;

  insert into public.system_config(key, value, updated_at)
  values
    (v_roster_key, array_to_string(v_roster_codes, ','), now()),
    (v_start_key, to_char(v_start, 'HH24:MI'), now()),
    (v_end_key, to_char(v_end, 'HH24:MI'), now())
  on conflict (key) do update
    set value = excluded.value,
        updated_at = excluded.updated_at;

  return jsonb_build_object(
    'day', v_day,
    'start_time', to_char(v_start, 'HH24:MI'),
    'end_time', to_char(v_end, 'HH24:MI'),
    'scanner_codes', array_to_string(v_roster_codes, ','),
    'assigned_count', cardinality(v_ids)
  );
end;
$$;
revoke all on function public.set_council_prayer_scanner_duty(text, bigint[], text, text) from public, anon;
grant execute on function public.set_council_prayer_scanner_duty(text, bigint[], text, text) to authenticated;
