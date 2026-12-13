-- Match room-leave scans against the signed-in teacher's authorized current-term
-- classes in the database. No classroom picker or full student roster is needed.
create or replace function public.prayer_face_match_room_leave_scan_batch(
  p_embeddings jsonb,
  p_academic_year integer,
  p_semester integer
)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, public, extensions
as $$
declare
  v_uid uuid := auth.uid();
  v_embedding jsonb;
  v_query extensions.vector;
  v_best record;
  v_second double precision;
  v_result jsonb;
  v_results jsonb := '[]'::jsonb;
  v_index integer := 0;
begin
  if v_uid is null then
    raise exception 'authentication required' using errcode='42501';
  end if;
  if public.get_user_role() not in ('admin','teacher') then
    raise exception 'ไม่มีสิทธิ์สแกนใบอนุญาตออกนอกห้อง' using errcode='42501';
  end if;
  if p_academic_year not between 2000 and 3000 or p_semester not between 1 and 3 then
    raise exception 'ปีการศึกษาหรือภาคเรียนไม่ถูกต้อง';
  end if;
  if jsonb_typeof(p_embeddings) <> 'array'
     or jsonb_array_length(p_embeddings) < 1
     or jsonb_array_length(p_embeddings) > 12 then
    raise exception 'จำนวนใบหน้าไม่ถูกต้อง';
  end if;

  for v_embedding in select value from jsonb_array_elements(p_embeddings)
  loop
    if jsonb_typeof(v_embedding) <> 'array'
       or jsonb_array_length(v_embedding) <> 128
       or exists(select 1 from jsonb_array_elements(v_embedding) e where jsonb_typeof(e) <> 'number') then
      raise exception 'ข้อมูลใบหน้าไม่ถูกต้อง';
    end if;
    v_query := ('[' || (select string_agg(value, ',') from jsonb_array_elements_text(v_embedding)) || ']')::extensions.vector;

    select t.student_id, s.student_code, s.full_name, s.main_room, s.image_url,
      (1 - (t.embedding <=> v_query))::double precision as similarity
    into v_best
    from public.prayer_face_templates t
    join public.students s on s.id = t.student_id
    join public.prayer_face_consents c on c.student_id = t.student_id
      and c.is_active and 'room_leave' = any(c.purpose_scopes)
    where s.is_active
      and t.model_version = 'opencv-yunet-sface-int8-2021dec-v1'
      and extensions.vector_dims(t.embedding) = 128
      and exists (
        select 1
        from public.class_students cs
        join public.classes cl on cl.id = cs.class_id
        where cs.student_id = t.student_id
          and cs.is_active is not false
          and cl.academic_year = p_academic_year
          and cl.semester = p_semester
          and public._can_manage_student_room_leave(cl.id)
      )
    order by t.embedding <=> v_query
    limit 1;

    if not found then
      v_result := jsonb_build_object('matched', false, 'reason', 'no_consented_candidate');
    else
      v_second := null;
      select (1 - (t.embedding <=> v_query))::double precision
      into v_second
      from public.prayer_face_templates t
      join public.prayer_face_consents c on c.student_id = t.student_id
        and c.is_active and 'room_leave' = any(c.purpose_scopes)
      where t.student_id <> v_best.student_id
        and t.model_version = 'opencv-yunet-sface-int8-2021dec-v1'
        and extensions.vector_dims(t.embedding) = 128
        and exists (
          select 1
          from public.class_students cs
          join public.classes cl on cl.id = cs.class_id
          where cs.student_id = t.student_id
            and cs.is_active is not false
            and cl.academic_year = p_academic_year
            and cl.semester = p_semester
            and public._can_manage_student_room_leave(cl.id)
        )
      order by t.embedding <=> v_query
      limit 1;

      if v_best.similarity < 0.363 then
        v_result := jsonb_build_object('matched', false, 'reason', 'low_similarity', 'similarity', v_best.similarity);
      elsif v_second is not null and v_best.similarity - v_second < 0.08 then
        v_result := jsonb_build_object('matched', false, 'reason', 'ambiguous', 'similarity', v_best.similarity);
      else
        v_result := jsonb_build_object(
          'matched', true,
          'student', jsonb_build_object(
            'id', v_best.student_id,
            'student_code', v_best.student_code,
            'full_name', v_best.full_name,
            'main_room', v_best.main_room,
            'image_url', v_best.image_url
          ),
          'similarity', v_best.similarity
        );
      end if;
    end if;

    v_results := v_results || jsonb_build_array(v_result || jsonb_build_object('face_index', v_index));
    v_index := v_index + 1;
  end loop;
  return v_results;
end;
$$;

revoke all on function public.prayer_face_match_room_leave_scan_batch(jsonb,integer,integer) from public, anon;
grant execute on function public.prayer_face_match_room_leave_scan_batch(jsonb,integer,integer) to authenticated;
