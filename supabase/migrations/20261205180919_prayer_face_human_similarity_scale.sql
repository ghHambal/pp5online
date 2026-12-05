-- Match using the Human FaceRes similarity scale: 0.05 x raw Euclidean distance.
-- This keeps the score mapping aligned with Human.match.similarity.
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
            ((0.8 - 0.05 * (t.embedding <-> v_embedding)) / 0.6)::numeric))::numeric, 2)::double precision as similarity
        from public.prayer_face_templates t join public.students s on s.id = t.student_id
        where s.is_active and t.model_version = 'human-3.3.6-faceres-raw-v2'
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

create or replace function public.prayer_face_match_candidate(
  p_embedding extensions.vector, p_prayer_period text
)
returns jsonb language plpgsql security definer set search_path = pg_catalog, public, extensions as $$
declare
  v_uid uuid := auth.uid();
  v_best record;
  v_second_similarity double precision;
  v_index integer := 0;
  v_row record;
begin
  if v_uid is null then raise exception 'authentication required' using errcode = '42501'; end if;
  if p_prayer_period is null or p_prayer_period not in ('dhuhr', 'asr') then raise exception 'ช่วงละหมาดไม่ถูกต้อง'; end if;
  if not public.prayer_face_is_scanner() then raise exception 'บัญชีนี้ไม่มีสิทธิ์ใช้กล้องสแกนละหมาด' using errcode = '42501'; end if;
  if p_embedding is null or extensions.vector_dims(p_embedding) not between 64 and 2000 then return jsonb_build_object('matched', false); end if;

  for v_row in
    select s.id, s.student_code, s.full_name, s.main_room, s.image_url,
      round(greatest(0::numeric, least(1::numeric,
        ((0.8 - 0.05 * (t.embedding <-> p_embedding)) / 0.6)::numeric))::numeric, 2)::double precision as similarity
    from public.prayer_face_templates t
    join public.students s on s.id = t.student_id
    where s.is_active and t.model_version = 'human-3.3.6-faceres-raw-v2'
      and extensions.vector_dims(t.embedding) = extensions.vector_dims(p_embedding)
    order by t.embedding <-> p_embedding asc
    limit 2
  loop
    v_index := v_index + 1;
    if v_index = 1 then v_best := v_row;
    else v_second_similarity := v_row.similarity;
    end if;
  end loop;

  if v_index = 0 then return jsonb_build_object('matched', false); end if;
  if v_best.similarity < 0.76 or (v_second_similarity is not null and v_best.similarity - v_second_similarity < 0.08) then
    return jsonb_build_object('matched', false);
  end if;
  return jsonb_build_object('matched', true, 'student', jsonb_build_object(
    'id', v_best.id, 'student_code', v_best.student_code, 'full_name', v_best.full_name,
    'main_room', v_best.main_room, 'image_url', v_best.image_url
  ), 'similarity', v_best.similarity);
end $$;
revoke all on function public.prayer_face_match_candidate(extensions.vector, text) from public, anon;
grant execute on function public.prayer_face_match_candidate(extensions.vector, text) to authenticated;

-- Verify a newly enrolled profile against a live face without recording attendance.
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
  v_second_similarity double precision;
  v_rank integer := 0;
begin
  if v_uid is null then
    raise exception 'authentication required' using errcode = '42501';
  end if;
  if not public.prayer_face_can_enroll(p_student_id) then
    raise exception 'ไม่มีสิทธิ์ทดสอบแม่แบบใบหน้าในห้องนี้' using errcode = '42501';
  end if;
  if p_embedding is null or extensions.vector_dims(p_embedding) not between 64 and 2000 then
    return jsonb_build_object('matched', false, 'reason', 'invalid_embedding');
  end if;

  for v_row in
    select t.student_id,
      round(greatest(0::numeric, least(1::numeric,
        ((0.8 - 0.05 * (t.embedding <-> p_embedding)) / 0.6)::numeric))::numeric, 2)::double precision as similarity
    from public.prayer_face_templates t
    join public.students s on s.id = t.student_id
    where s.is_active
      and t.model_version = 'human-3.3.6-faceres-raw-v2'
      and extensions.vector_dims(t.embedding) = extensions.vector_dims(p_embedding)
    order by t.embedding <-> p_embedding asc
    limit 2
  loop
    v_rank := v_rank + 1;
    if v_rank = 1 then
      v_best_student_id := v_row.student_id;
      v_best_similarity := v_row.similarity;
    else
      v_second_similarity := v_row.similarity;
    end if;
  end loop;

  if v_rank = 0 then
    if exists (select 1 from public.prayer_face_templates where student_id = p_student_id) then
      return jsonb_build_object('matched', false, 'reason', 'template_outdated');
    end if;
    return jsonb_build_object('matched', false, 'reason', 'no_active_template');
  end if;
  if v_best_student_id <> p_student_id then
    return jsonb_build_object('matched', false, 'reason', 'different_student', 'similarity', v_best_similarity);
  end if;
  if v_best_similarity < 0.76 then
    return jsonb_build_object('matched', false, 'reason', 'below_threshold', 'similarity', v_best_similarity);
  end if;
  if v_second_similarity is not null and v_best_similarity - v_second_similarity < 0.08 then
    return jsonb_build_object('matched', false, 'reason', 'ambiguous', 'similarity', v_best_similarity);
  end if;

  return jsonb_build_object('matched', true, 'reason', 'matched', 'similarity', v_best_similarity);
end;
$$;

revoke all on function public.prayer_face_verify_template(integer, extensions.vector) from public, anon;
grant execute on function public.prayer_face_verify_template(integer, extensions.vector) to authenticated;
