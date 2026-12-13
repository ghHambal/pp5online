-- Switch prayer-face templates to YuNet detection and normalized SFace vectors.
-- Old Human FaceRes vectors remain stored but are deliberately excluded from matching.
create or replace function public.prayer_face_save_template(
  p_student_id integer, p_embedding extensions.vector, p_model_version text, p_enrollment_confirmed boolean
)
returns jsonb language plpgsql security definer set search_path = pg_catalog, public, extensions as $$
declare v_uid uuid := auth.uid(); v_existed boolean;
begin
  if v_uid is null then raise exception 'authentication required' using errcode = '42501'; end if;
  if not public.prayer_face_can_enroll(p_student_id) then raise exception 'ไม่มีสิทธิ์ลงทะเบียนใบหน้าในห้องนี้' using errcode = '42501'; end if;
  if p_enrollment_confirmed is distinct from true then raise exception 'กรุณายืนยันว่าได้รับอนุญาตและแจ้งวัตถุประสงค์การใช้ข้อมูลแล้ว'; end if;
  if p_embedding is null or extensions.vector_dims(p_embedding) <> 128 then
    raise exception 'แม่แบบ SFace ต้องมี 128 ค่า';
  end if;
  if p_model_version is distinct from 'opencv-yunet-sface-int8-2021dec-v1' then raise exception 'รุ่นโมเดลใบหน้าไม่รองรับ'; end if;
  if not exists (select 1 from public.students s where s.id = p_student_id and s.is_active) then
    raise exception 'ไม่พบนักเรียนที่กำลังศึกษาอยู่';
  end if;
  select exists(select 1 from public.prayer_face_templates where student_id = p_student_id) into v_existed;
  insert into public.prayer_face_templates(student_id, embedding, model_version, enrollment_confirmed, enrolled_by_profile_id, enrolled_at, updated_at)
  values (p_student_id, p_embedding, p_model_version, true, v_uid, now(), now())
  on conflict(student_id) do update set embedding = excluded.embedding, model_version = excluded.model_version,
    enrollment_confirmed = true, enrolled_by_profile_id = excluded.enrolled_by_profile_id, enrolled_at = now(), updated_at = now();
  insert into public.prayer_face_audit_logs(actor_profile_id, student_id, action, details)
  values (v_uid, p_student_id, case when v_existed then 'updated' else 'enrolled' end,
    jsonb_build_object('model_version', p_model_version));
  return jsonb_build_object('student_id', p_student_id, 'updated', v_existed);
end $$;
revoke all on function public.prayer_face_save_template(integer, extensions.vector, text, boolean) from public, anon;
grant execute on function public.prayer_face_save_template(integer, extensions.vector, text, boolean) to authenticated;

create or replace function public.prayer_face_enrollment_students(p_query text)
returns jsonb
language plpgsql
stable
security definer
set search_path = pg_catalog, public
as $$
declare
  v_uid uuid := auth.uid();
  v_query text := nullif(btrim(p_query), '');
  v_result jsonb;
begin
  if v_uid is null then raise exception 'authentication required' using errcode = '42501'; end if;
  if v_query is null or length(v_query) < 2 then return '[]'::jsonb; end if;
  if not public.asr_prayer_is_admin() and not exists (
    select 1 from public.prayer_face_enrollment_access where profile_id = v_uid
  ) then raise exception 'ไม่มีสิทธิ์ลงทะเบียนใบหน้า' using errcode = '42501'; end if;

  select coalesce(jsonb_agg(jsonb_build_object(
    'id', s.id, 'student_code', s.student_code, 'full_name', s.full_name,
    'main_room', s.main_room, 'religion_room', s.religion_room, 'image_url', s.image_url,
    'has_template', t.student_id is not null,
    'has_current_template', t.model_version = 'opencv-yunet-sface-int8-2021dec-v1'
  ) order by s.full_name), '[]'::jsonb)
  into v_result
  from (
    select st.* from public.students st
    where st.is_active
      and (st.full_name ilike '%' || v_query || '%' or st.student_code ilike '%' || v_query || '%')
      and (public.asr_prayer_is_admin() or exists (
        select 1 from public.prayer_face_enrollment_access a
        where a.profile_id = v_uid and a.main_room in (st.main_room, st.religion_room)
      ))
    order by st.full_name limit 50
  ) s
  left join public.prayer_face_templates t on t.student_id = s.id;
  return v_result;
end;
$$;
revoke all on function public.prayer_face_enrollment_students(text) from public, anon;
grant execute on function public.prayer_face_enrollment_students(text) to authenticated;

create or replace function public.prayer_face_match_candidates(
  p_embeddings jsonb,
  p_prayer_period text
)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, public, extensions
as $$
declare
  v_uid uuid := auth.uid();
  v_item jsonb;
  v_position bigint;
  v_vector_text text;
  v_embedding extensions.vector;
  v_best jsonb;
  v_second_similarity double precision;
  v_rank integer;
  v_face jsonb;
  v_results jsonb := '[]'::jsonb;
  v_used_ids jsonb := '[]'::jsonb;
begin
  if v_uid is null then raise exception 'authentication required' using errcode = '42501'; end if;
  if p_prayer_period is null or p_prayer_period not in ('dhuhr', 'asr') then raise exception 'ช่วงละหมาดไม่ถูกต้อง'; end if;
  if not public.prayer_face_is_scanner() then raise exception 'บัญชีนี้ไม่มีสิทธิ์ใช้กล้องสแกนละหมาด' using errcode = '42501'; end if;
  if jsonb_typeof(p_embeddings) <> 'array' or jsonb_array_length(p_embeddings) > 12 then
    raise exception 'ข้อมูลใบหน้าไม่ถูกต้องหรือมีจำนวนเกินกำหนด';
  end if;

  for v_item, v_position in
    select value, ordinality from jsonb_array_elements(p_embeddings) with ordinality
  loop
    if jsonb_typeof(v_item) <> 'array' or jsonb_array_length(v_item) <> 128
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

    v_rank := 0;
    v_best := null;
    v_second_similarity := null;
    for v_face in
      select jsonb_build_object(
        'id', matched.id, 'student_code', matched.student_code, 'full_name', matched.full_name,
        'main_room', matched.main_room, 'image_url', matched.image_url, 'similarity', matched.similarity
      )
      from (
        select s.id, s.student_code, s.full_name, s.main_room, s.image_url,
          (1 - (t.embedding <=> v_embedding))::double precision as similarity
        from public.prayer_face_templates t
        join public.students s on s.id = t.student_id
        where s.is_active
          and t.model_version = 'opencv-yunet-sface-int8-2021dec-v1'
          and extensions.vector_dims(t.embedding) = 128
        order by t.embedding <=> v_embedding
        limit 2
      ) matched
    loop
      v_rank := v_rank + 1;
      if v_rank = 1 then v_best := v_face;
      else v_second_similarity := (v_face->>'similarity')::double precision;
      end if;
    end loop;

    if v_rank = 0 or v_best is null
       or (v_best->>'similarity')::double precision < 0.363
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
end;
$$;
revoke all on function public.prayer_face_match_candidates(jsonb, text) from public, anon;
grant execute on function public.prayer_face_match_candidates(jsonb, text) to authenticated;

create or replace function public.prayer_face_match_candidate(
  p_embedding extensions.vector,
  p_prayer_period text
)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, public, extensions
as $$
declare
  v_uid uuid := auth.uid();
  v_row record;
  v_best record;
  v_second_similarity double precision;
  v_rank integer := 0;
begin
  if v_uid is null then raise exception 'authentication required' using errcode = '42501'; end if;
  if p_prayer_period is null or p_prayer_period not in ('dhuhr', 'asr') then raise exception 'ช่วงละหมาดไม่ถูกต้อง'; end if;
  if not public.prayer_face_is_scanner() then raise exception 'บัญชีนี้ไม่มีสิทธิ์ใช้กล้องสแกนละหมาด' using errcode = '42501'; end if;
  if p_embedding is null or extensions.vector_dims(p_embedding) <> 128 then return jsonb_build_object('matched', false); end if;

  for v_row in
    select s.id, s.student_code, s.full_name, s.main_room, s.image_url,
      (1 - (t.embedding <=> p_embedding))::double precision as similarity
    from public.prayer_face_templates t
    join public.students s on s.id = t.student_id
    where s.is_active
      and t.model_version = 'opencv-yunet-sface-int8-2021dec-v1'
      and extensions.vector_dims(t.embedding) = 128
    order by t.embedding <=> p_embedding
    limit 2
  loop
    v_rank := v_rank + 1;
    if v_rank = 1 then v_best := v_row;
    else v_second_similarity := v_row.similarity;
    end if;
  end loop;

  if v_rank = 0 then return jsonb_build_object('matched', false); end if;
  if v_best.similarity < 0.363 or (v_second_similarity is not null and v_best.similarity - v_second_similarity < 0.08) then
    return jsonb_build_object('matched', false, 'similarity', v_best.similarity);
  end if;
  return jsonb_build_object('matched', true, 'student', jsonb_build_object(
    'id', v_best.id, 'student_code', v_best.student_code, 'full_name', v_best.full_name,
    'main_room', v_best.main_room, 'image_url', v_best.image_url
  ), 'similarity', v_best.similarity);
end;
$$;
revoke all on function public.prayer_face_match_candidate(extensions.vector, text) from public, anon;
grant execute on function public.prayer_face_match_candidate(extensions.vector, text) to authenticated;

create or replace function public.prayer_face_verify_template(
  p_student_id integer,
  p_embedding extensions.vector
)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, public, extensions
as $$
declare
  v_uid uuid := auth.uid();
  v_row record;
  v_best_student_id integer;
  v_best_similarity double precision;
  v_best_distance double precision;
  v_second_similarity double precision;
  v_second_distance double precision;
  v_rank integer := 0;
begin
  if v_uid is null then raise exception 'authentication required' using errcode = '42501'; end if;
  if not public.prayer_face_can_enroll(p_student_id) then raise exception 'ไม่มีสิทธิ์ทดสอบแม่แบบใบหน้าในห้องนี้' using errcode = '42501'; end if;
  if p_embedding is null or extensions.vector_dims(p_embedding) <> 128 then
    return jsonb_build_object('matched', false, 'reason', 'invalid_embedding');
  end if;

  for v_row in
    select t.student_id,
      (1 - (t.embedding <=> p_embedding))::double precision as similarity,
      (t.embedding <=> p_embedding)::double precision as distance
    from public.prayer_face_templates t
    join public.students s on s.id = t.student_id
    where s.is_active
      and t.model_version = 'opencv-yunet-sface-int8-2021dec-v1'
      and extensions.vector_dims(t.embedding) = 128
    order by t.embedding <=> p_embedding
    limit 2
  loop
    v_rank := v_rank + 1;
    if v_rank = 1 then
      v_best_student_id := v_row.student_id;
      v_best_similarity := v_row.similarity;
      v_best_distance := v_row.distance;
    else
      v_second_similarity := v_row.similarity;
      v_second_distance := v_row.distance;
    end if;
  end loop;

  if v_rank = 0 then
    if exists (select 1 from public.prayer_face_templates where student_id = p_student_id) then
      return jsonb_build_object('matched', false, 'reason', 'template_outdated');
    end if;
    return jsonb_build_object('matched', false, 'reason', 'no_active_template');
  end if;
  if v_best_student_id <> p_student_id then
    return jsonb_build_object('matched', false, 'reason', 'different_student',
      'similarity', v_best_similarity, 'distance', v_best_distance,
      'second_similarity', v_second_similarity, 'second_distance', v_second_distance);
  end if;
  if v_best_similarity < 0.363 then
    return jsonb_build_object('matched', false, 'reason', 'below_threshold',
      'similarity', v_best_similarity, 'distance', v_best_distance,
      'second_similarity', v_second_similarity, 'second_distance', v_second_distance);
  end if;
  if v_second_similarity is not null and v_best_similarity - v_second_similarity < 0.08 then
    return jsonb_build_object('matched', false, 'reason', 'ambiguous',
      'similarity', v_best_similarity, 'distance', v_best_distance,
      'second_similarity', v_second_similarity, 'second_distance', v_second_distance);
  end if;

  return jsonb_build_object('matched', true, 'reason', 'matched',
    'similarity', v_best_similarity, 'distance', v_best_distance,
    'second_similarity', v_second_similarity, 'second_distance', v_second_distance);
end;
$$;
revoke all on function public.prayer_face_verify_template(integer, extensions.vector) from public, anon;
grant execute on function public.prayer_face_verify_template(integer, extensions.vector) to authenticated;
