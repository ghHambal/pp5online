-- Keep a completed session discoverable only to eliminated students while its
-- ephemeral practice pool is still available. Session expiry remains enforced.
CREATE OR REPLACE FUNCTION public.active_battle_list_for_student()
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_student_id INTEGER;
  v_result JSONB;
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'กรุณาเข้าสู่ระบบ'; END IF;
  SELECT s.id INTO v_student_id FROM public.students s WHERE s.profile_id = v_uid;
  IF v_student_id IS NULL THEN RAISE EXCEPTION 'ไม่พบบัญชีนักเรียน'; END IF;
  DELETE FROM public.active_battle_sessions WHERE expires_at <= now();
  SELECT COALESCE(jsonb_agg(jsonb_build_object(
    'session_id', b.id, 'class_name', c.class_name,
    'subject_name', ms.subject_name, 'status', b.status,
    'mode', b.state->>'mode', 'input_mode', b.state->>'input_mode',
    'created_at', b.created_at, 'state_version', b.state_version,
    'participant_id', p->>'id', 'participant_kind', p->>'kind',
    'participant_name', COALESCE(p->>'team_name', p->>'display_name'),
    'representative_student_id', p->'representative_student_id'
  ) ORDER BY b.created_at DESC), '[]'::jsonb)
  INTO v_result
  FROM public.active_battle_sessions b
  JOIN public.classes c ON c.id = b.class_id
  LEFT JOIN public.master_subjects ms ON ms.id = c.course_id
  CROSS JOIN LATERAL jsonb_array_elements(b.state->'participants') p
  WHERE b.expires_at > now()
    AND (
      b.status IN ('lobby','qualifying','battle','paused')
      OR (
        b.status = 'completed'
        AND p->>'eliminated' = 'true'
        AND jsonb_array_length(COALESCE(b.state->'practice_questions','[]'::jsonb)) > 0
      )
    )
    AND EXISTS (
      SELECT 1 FROM jsonb_array_elements_text(p->'student_ids') sid
      WHERE sid::INTEGER = v_student_id
    );
  RETURN v_result;
END;
$$;
