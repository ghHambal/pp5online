-- Expose the nearest and runner-up distances during enrollment verification.
-- This is diagnostic only: matching thresholds and attendance behavior are unchanged.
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
      (t.embedding <-> p_embedding)::double precision as distance,
      round(greatest(0::numeric, least(1::numeric,
        ((0.8 - 0.05 * (t.embedding <-> p_embedding)) / 0.6)::numeric))::numeric, 2)::double precision as similarity
    from public.prayer_face_templates t
    join public.students s on s.id = t.student_id
    where s.is_active
      and t.model_version = 'human-3.3.6-faceres-raw-v2'
      and extensions.vector_dims(t.embedding) = extensions.vector_dims(p_embedding)
    order by t.embedding <-> p_embedding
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
    return jsonb_build_object(
      'matched', false, 'reason', 'different_student',
      'similarity', v_best_similarity, 'distance', v_best_distance,
      'second_similarity', v_second_similarity, 'second_distance', v_second_distance
    );
  end if;
  if v_best_similarity < 0.76 then
    return jsonb_build_object(
      'matched', false, 'reason', 'below_threshold',
      'similarity', v_best_similarity, 'distance', v_best_distance,
      'second_similarity', v_second_similarity, 'second_distance', v_second_distance
    );
  end if;
  if v_second_similarity is not null and v_best_similarity - v_second_similarity < 0.08 then
    return jsonb_build_object(
      'matched', false, 'reason', 'ambiguous',
      'similarity', v_best_similarity, 'distance', v_best_distance,
      'second_similarity', v_second_similarity, 'second_distance', v_second_distance
    );
  end if;

  return jsonb_build_object(
    'matched', true, 'reason', 'matched',
    'similarity', v_best_similarity, 'distance', v_best_distance,
    'second_similarity', v_second_similarity, 'second_distance', v_second_distance
  );
end;
$$;

revoke all on function public.prayer_face_verify_template(integer, extensions.vector) from public, anon;
grant execute on function public.prayer_face_verify_template(integer, extensions.vector) to authenticated;
