-- Make room assignment authoritative for enrollment access, and batch face matching
-- so the scanner can label multiple students in one camera frame.

create or replace function public.prayer_face_enrollment_admin_data()
returns jsonb language plpgsql stable security definer set search_path = pg_catalog, public as $$
declare v_year integer; v_semester integer;
begin
  if auth.uid() is null or not public.asr_prayer_is_admin() then
    raise exception 'admin access required' using errcode = '42501';
  end if;
  select nullif(value, '')::integer into v_year from public.system_config where key = 'academicYear';
  select nullif(value, '')::integer into v_semester from public.system_config where key = 'semester';
  return jsonb_build_object(
    'rooms', coalesce((
      select jsonb_agg(jsonb_build_object(
        'main_room', r.main_room,
        'teachers', coalesce((
          select jsonb_agg(jsonb_build_object(
            'profile_id', t.profile_id, 'teacher_code', t.teacher_code, 'full_name', t.full_name
          ) order by t.full_name)
          from public.homeroom_teachers h
          join public.teachers t on t.id = h.teacher_id
          where h.main_room = r.main_room and h.academic_year = v_year and h.semester = v_semester
            and t.profile_id is not null and coalesce(t.staff_type, '') <> 'ลาออก'
        ), '[]'::jsonb)
      ) order by r.main_room)
      from (select distinct main_room from public.homeroom_teachers
        where academic_year = v_year and semester = v_semester and nullif(btrim(main_room), '') is not null) r
    ), '[]'::jsonb),
    'grants', coalesce((
      select jsonb_agg(jsonb_build_object('profile_id', a.profile_id, 'main_room', a.main_room,
        'teacher_name', t.full_name, 'teacher_code', t.teacher_code) order by t.full_name, a.main_room)
      from public.prayer_face_enrollment_access a join public.teachers t on t.profile_id = a.profile_id
    ), '[]'::jsonb)
  );
end $$;
revoke all on function public.prayer_face_enrollment_admin_data() from public, anon;
grant execute on function public.prayer_face_enrollment_admin_data() to authenticated;

create or replace function public.prayer_face_grant_room_advisors(p_main_room text)
returns jsonb language plpgsql security definer set search_path = pg_catalog, public as $$
declare
  v_uid uuid := auth.uid(); v_year integer; v_semester integer; v_room text := nullif(btrim(p_main_room), '');
  v_teacher record; v_count integer := 0; v_names jsonb := '[]'::jsonb;
begin
  if v_uid is null or not public.asr_prayer_is_admin() then
    raise exception 'admin access required' using errcode = '42501';
  end if;
  if v_room is null then raise exception 'กรุณาเลือกห้องที่ปรึกษา'; end if;
  select nullif(value, '')::integer into v_year from public.system_config where key = 'academicYear';
  select nullif(value, '')::integer into v_semester from public.system_config where key = 'semester';
  for v_teacher in
    select distinct t.profile_id, t.full_name, t.teacher_code
    from public.homeroom_teachers h join public.teachers t on t.id = h.teacher_id
    where h.main_room = v_room and h.academic_year = v_year and h.semester = v_semester
      and t.profile_id is not null and coalesce(t.staff_type, '') <> 'ลาออก'
    order by t.full_name
  loop
    insert into public.prayer_face_enrollment_access(profile_id, main_room, granted_by_profile_id)
    values (v_teacher.profile_id, v_room, v_uid) on conflict (profile_id, main_room) do nothing;
    if found then
      insert into public.prayer_face_audit_logs(actor_profile_id, action, details)
      values (v_uid, 'access_granted', jsonb_build_object('profile_id', v_teacher.profile_id, 'main_room', v_room));
      v_count := v_count + 1;
    end if;
    v_names := v_names || jsonb_build_array(jsonb_build_object(
      'profile_id', v_teacher.profile_id, 'full_name', v_teacher.full_name, 'teacher_code', v_teacher.teacher_code
    ));
  end loop;
  if jsonb_array_length(v_names) = 0 then raise exception 'ไม่พบครูที่ปรึกษาที่มีบัญชีในระบบสำหรับห้องนี้'; end if;
  return jsonb_build_object('main_room', v_room, 'teachers', v_names, 'new_grants', v_count);
end $$;
revoke all on function public.prayer_face_grant_room_advisors(text) from public, anon;
grant execute on function public.prayer_face_grant_room_advisors(text) to authenticated;

-- Keep this RPC only for revocation; clients cannot bypass the room-first grant flow.
create or replace function public.prayer_face_set_enrollment_access(
  p_profile_id uuid, p_main_room text, p_enabled boolean
)
returns void language plpgsql security definer set search_path = pg_catalog, public as $$
declare v_uid uuid := auth.uid();
begin
  if v_uid is null or not public.asr_prayer_is_admin() then
    raise exception 'admin access required' using errcode = '42501';
  end if;
  if p_enabled is distinct from false then
    raise exception 'การมอบสิทธิ์ต้องเลือกห้อง เพื่อดึงครูที่ปรึกษาปัจจุบันจากระบบ';
  end if;
  if p_profile_id is null or nullif(btrim(p_main_room), '') is null then
    raise exception 'กรุณาระบุรายการสิทธิ์ที่ต้องการถอน';
  end if;
  delete from public.prayer_face_enrollment_access
    where profile_id = p_profile_id and main_room = btrim(p_main_room);
  if found then
    insert into public.prayer_face_audit_logs(actor_profile_id, action, details)
    values (v_uid, 'access_revoked', jsonb_build_object('profile_id', p_profile_id, 'main_room', btrim(p_main_room)));
  end if;
end $$;
revoke all on function public.prayer_face_set_enrollment_access(uuid, text, boolean) from public, anon;
grant execute on function public.prayer_face_set_enrollment_access(uuid, text, boolean) to authenticated;

create or replace function public.prayer_face_match_candidates(
  p_embeddings jsonb, p_prayer_period text
)
returns jsonb language plpgsql security definer set search_path = pg_catalog, public, extensions as $$
declare
  v_uid uuid := auth.uid(); v_item jsonb; v_position bigint; v_vector_text text; v_embedding extensions.vector;
  v_best jsonb; v_second_similarity double precision; v_rank integer; v_face jsonb;
  v_results jsonb := '[]'::jsonb; v_used_ids jsonb := '[]'::jsonb;
begin
  if v_uid is null then raise exception 'authentication required' using errcode = '42501'; end if;
  if p_prayer_period is null or p_prayer_period not in ('dhuhr', 'asr') then
    raise exception 'ช่วงละหมาดไม่ถูกต้อง';
  end if;
  if not public.prayer_face_is_scanner() then
    raise exception 'บัญชีนี้ไม่มีสิทธิ์ใช้กล้องสแกนละหมาด' using errcode = '42501';
  end if;
  if jsonb_typeof(p_embeddings) <> 'array' or jsonb_array_length(p_embeddings) > 12 then
    raise exception 'ข้อมูลใบหน้าไม่ถูกต้องหรือมีจำนวนเกินกำหนด';
  end if;

  for v_item, v_position in
    select value, ordinality from jsonb_array_elements(p_embeddings) with ordinality
  loop
    if jsonb_typeof(v_item) <> 'array' or jsonb_array_length(v_item) not between 64 and 2000
       or exists (select 1 from jsonb_array_elements(v_item) as elements(value) where jsonb_typeof(elements.value) <> 'number') then
      v_results := v_results || jsonb_build_array(jsonb_build_object('face_index', v_position - 1, 'matched', false));
      continue;
    end if;
    select '[' || string_agg(elements.value, ',') || ']' into v_vector_text
      from jsonb_array_elements_text(v_item) as elements(value);
    begin
      v_embedding := v_vector_text::extensions.vector;
    exception when others then
      v_results := v_results || jsonb_build_array(jsonb_build_object('face_index', v_position - 1, 'matched', false));
      continue;
    end;

    v_rank := 0; v_second_similarity := null;
    for v_face in
      select jsonb_build_object(
        'id', matched.id, 'student_code', matched.student_code, 'full_name', matched.full_name,
        'main_room', matched.main_room, 'image_url', matched.image_url, 'similarity', matched.similarity
      )
      from (
        select s.id, s.student_code, s.full_name, s.main_room, s.image_url,
          round(greatest(0::numeric, least(1::numeric,
            ((0.8 - 0.5 * (t.embedding <-> v_embedding)) / 0.6)::numeric))::numeric, 2)::double precision as similarity
        from public.prayer_face_templates t join public.students s on s.id = t.student_id
        where s.is_active and t.model_version = 'human-3.3.6-faceres'
          and (p_prayer_period <> 'asr' or s.gender = 'หญิง')
          and extensions.vector_dims(t.embedding) = extensions.vector_dims(v_embedding)
        order by t.embedding <-> v_embedding asc limit 2
      ) matched
    loop
      v_rank := v_rank + 1;
      if v_rank = 1 then v_best := v_face;
      else v_second_similarity := (v_face->>'similarity')::double precision;
      end if;
    end loop;

    if v_rank = 0 or v_best is null
       or (v_best->>'similarity')::double precision < 0.76
       or (v_second_similarity is not null and (v_best->>'similarity')::double precision - v_second_similarity < 0.08)
       or v_used_ids ? (v_best->>'id') then
      v_results := v_results || jsonb_build_array(jsonb_build_object('face_index', v_position - 1, 'matched', false));
      continue;
    end if;
    v_used_ids := v_used_ids || jsonb_build_array(v_best->>'id');
    v_results := v_results || jsonb_build_array(jsonb_build_object(
      'face_index', v_position - 1, 'matched', true, 'student', v_best,
      'similarity', (v_best->>'similarity')::double precision
    ));
  end loop;
  return v_results;
end $$;
revoke all on function public.prayer_face_match_candidates(jsonb, text) from public, anon;
grant execute on function public.prayer_face_match_candidates(jsonb, text) to authenticated;
