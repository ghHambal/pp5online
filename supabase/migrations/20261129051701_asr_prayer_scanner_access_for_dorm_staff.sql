-- Grant Asr scanning scopes to dorm staff and the requested cross-scope scanner.
-- Staff are resolved from their stable teacher_code; no generated profile IDs are hardcoded.
do $$
declare
  v_code text;
  v_profile_id uuid;
  v_matches integer;
  v_dorm_rows integer := 0;
  v_color_rows integer := 0;
  v_dorm_count integer;
  v_color_count integer;
begin
  foreach v_code in array array['2006','2022','2025','1087'] loop
    select count(*), (array_agg(t.profile_id))[1]
      into v_matches, v_profile_id
    from public.teachers t
    where t.teacher_code::text = v_code;

    if v_matches <> 1 or v_profile_id is null then
      raise exception 'Expected exactly one linked teacher profile for teacher_code %; found %', v_code, v_matches;
    end if;
  end loop;

  select count(*) into v_dorm_count from public.asr_prayer_dorms where is_active;
  select count(distinct btrim(s.house_color)) into v_color_count
  from public.students s
  where s.is_active is true
    and s.gender = 'หญิง'
    and nullif(btrim(s.house_color), '') is not null
    and btrim(s.house_color) <> '#N/A'
    and not exists (
      select 1 from public.asr_prayer_dorm_roster r
      where r.student_id = s.id and r.is_active
    );

  if v_dorm_count = 0 or v_color_count = 0 then
    raise exception 'Cannot grant Asr scanner scopes: active dorms %, commuter house colors %', v_dorm_count, v_color_count;
  end if;

  -- All four named staff can scan students assigned to any active dorm.
  insert into public.asr_prayer_access(profile_id, role_key, scope_type, scope_value)
  select t.profile_id, 'dorm_scanner', 'dorm', d.name
  from public.teachers t
  cross join public.asr_prayer_dorms d
  where t.teacher_code::text in ('2006','2022','2025','1087')
    and t.profile_id is not null
    and d.is_active
  on conflict (profile_id, role_key, scope_type, scope_value) where is_active
  do update set
    updated_at = now(),
    granted_by_profile_id = coalesce(excluded.granted_by_profile_id, public.asr_prayer_access.granted_by_profile_id);
  get diagnostics v_dorm_rows = row_count;

  -- Teacher 1087 can also scan all active commuter house-color scopes.
  insert into public.asr_prayer_access(profile_id, role_key, scope_type, scope_value)
  select t.profile_id, 'color_scanner', 'color', h.house_color
  from public.teachers t
  cross join (
    select distinct btrim(s.house_color) as house_color
    from public.students s
    where s.is_active is true
      and s.gender = 'หญิง'
      and nullif(btrim(s.house_color), '') is not null
      and btrim(s.house_color) <> '#N/A'
      and not exists (
        select 1 from public.asr_prayer_dorm_roster r
        where r.student_id = s.id and r.is_active
      )
  ) h
  where t.teacher_code::text = '1087'
    and t.profile_id is not null
  on conflict (profile_id, role_key, scope_type, scope_value) where is_active
  do update set
    updated_at = now(),
    granted_by_profile_id = coalesce(excluded.granted_by_profile_id, public.asr_prayer_access.granted_by_profile_id);
  get diagnostics v_color_rows = row_count;

  insert into public.asr_prayer_audit_logs(actor_profile_id, action, details)
  values (
    null,
    'scanner_access_bulk_granted',
    jsonb_build_object(
      'teacher_codes', jsonb_build_array('2006','2022','2025','1087'),
      'dorm_scanner_rows_upserted', v_dorm_rows,
      'color_scanner_rows_upserted_for_1087', v_color_rows,
      'active_dorms', v_dorm_count,
      'active_commuter_house_colors', v_color_count
    )
  );
end $$;
