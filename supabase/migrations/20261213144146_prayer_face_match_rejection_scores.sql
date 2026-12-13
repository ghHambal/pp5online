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
  v_similarity double precision;
  v_reason text;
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
      v_results := v_results || jsonb_build_array(jsonb_build_object('face_index', v_position - 1, 'matched', false, 'reason', 'invalid_embedding'));
      continue;
    end if;
    select '[' || string_agg(elements.value, ',') || ']' into v_vector_text
      from jsonb_array_elements_text(v_item) as elements(value);
    begin
      v_embedding := v_vector_text::extensions.vector;
    exception when others then
      v_results := v_results || jsonb_build_array(jsonb_build_object('face_index', v_position - 1, 'matched', false, 'reason', 'invalid_embedding'));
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

    if v_rank = 0 or v_best is null then
      v_results := v_results || jsonb_build_array(jsonb_build_object('face_index', v_position - 1, 'matched', false, 'reason', 'no_template'));
      continue;
    end if;

    v_similarity := (v_best->>'similarity')::double precision;
    v_reason := case
      when v_used_ids ? (v_best->>'id') then 'duplicate_match'
      when v_second_similarity is not null and v_similarity - v_second_similarity < 0.08 then 'ambiguous'
      when v_similarity < 0.363 then 'low_similarity'
      else null
    end;
    if v_reason is not null then
      v_results := v_results || jsonb_build_array(jsonb_build_object(
        'face_index', v_position - 1, 'matched', false,
        'similarity', v_similarity, 'reason', v_reason
      ));
      continue;
    end if;
    v_used_ids := v_used_ids || jsonb_build_array(v_best->>'id');
    v_results := v_results || jsonb_build_array(jsonb_build_object(
      'face_index', v_position - 1, 'matched', true, 'student', v_best,
      'similarity', v_similarity
    ));
  end loop;
  return v_results;
end;
$$;
revoke all on function public.prayer_face_match_candidates(jsonb, text) from public, anon;
grant execute on function public.prayer_face_match_candidates(jsonb, text) to authenticated;
