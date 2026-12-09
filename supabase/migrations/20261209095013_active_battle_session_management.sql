-- Add teacher controls for ephemeral sessions and expose their chosen title
-- to the teacher and student session lists.
CREATE OR REPLACE FUNCTION public.active_battle_teacher_rename_session(
  p_session_id UUID,
  p_display_name TEXT
) RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_row public.active_battle_sessions%ROWTYPE;
  v_is_admin BOOLEAN;
  v_name TEXT := btrim(COALESCE(p_display_name, ''));
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'กรุณาเข้าสู่ระบบ'; END IF;
  IF length(v_name) NOT BETWEEN 1 AND 80 THEN
    RAISE EXCEPTION 'ชื่อรายการต้องมี 1 ถึง 80 ตัวอักษร';
  END IF;
  SELECT * INTO v_row
  FROM public.active_battle_sessions
  WHERE id = p_session_id
  FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'ไม่พบรายการแข่งขันนี้'; END IF;
  v_is_admin := public.get_user_role() = 'admin'
    OR EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = v_uid AND p.is_also_admin IS TRUE);
  IF v_row.teacher_id IS DISTINCT FROM (
    SELECT t.id FROM public.teachers t WHERE t.profile_id = v_uid
  ) AND NOT v_is_admin THEN
    RAISE EXCEPTION 'เฉพาะครูผู้สร้างรายการแข่งขันเท่านั้นที่แก้ชื่อได้';
  END IF;
  UPDATE public.active_battle_sessions
  SET state = jsonb_set(state, '{display_name}', to_jsonb(v_name), true),
      state_version = state_version + 1,
      updated_at = now()
  WHERE id = p_session_id;
END;
$$;

CREATE OR REPLACE FUNCTION public.active_battle_teacher_delete_session(
  p_session_id UUID
) RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_teacher_id INTEGER;
  v_is_admin BOOLEAN;
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'กรุณาเข้าสู่ระบบ'; END IF;
  SELECT b.teacher_id INTO v_teacher_id
  FROM public.active_battle_sessions b
  WHERE b.id = p_session_id
  FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'ไม่พบรายการแข่งขันนี้'; END IF;
  v_is_admin := public.get_user_role() = 'admin'
    OR EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = v_uid AND p.is_also_admin IS TRUE);
  IF v_teacher_id IS DISTINCT FROM (
    SELECT t.id FROM public.teachers t WHERE t.profile_id = v_uid
  ) AND NOT v_is_admin THEN
    RAISE EXCEPTION 'เฉพาะครูผู้สร้างรายการแข่งขันเท่านั้นที่ลบได้';
  END IF;
  DELETE FROM public.active_battle_sessions WHERE id = p_session_id;
END;
$$;

CREATE OR REPLACE FUNCTION public.active_battle_list_for_teacher()
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_teacher_id INTEGER;
  v_is_admin BOOLEAN;
  v_sessions JSONB;
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'กรุณาเข้าสู่ระบบ'; END IF;
  SELECT t.id INTO v_teacher_id FROM public.teachers t WHERE t.profile_id = v_uid;
  v_is_admin := public.get_user_role() = 'admin'
    OR EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = v_uid AND p.is_also_admin IS TRUE);
  IF v_teacher_id IS NULL AND NOT v_is_admin THEN
    RAISE EXCEPTION 'เฉพาะครูผู้สอนเท่านั้นที่ดูห้องแข่งขันได้';
  END IF;
  DELETE FROM public.active_battle_sessions WHERE expires_at <= now();
  SELECT COALESCE(jsonb_agg(jsonb_build_object(
    'session_id', b.id,
    'class_id', b.class_id,
    'class_name', c.class_name,
    'subject_name', ms.subject_name,
    'display_name', b.state->>'display_name',
    'status', b.status,
    'phase', b.state->>'phase',
    'mode', b.state->>'mode',
    'input_mode', b.state->>'input_mode',
    'state_version', b.state_version,
    'created_at', b.created_at,
    'expires_at', b.expires_at
  ) ORDER BY b.updated_at DESC), '[]'::JSONB)
  INTO v_sessions
  FROM public.active_battle_sessions b
  JOIN public.classes c ON c.id = b.class_id
  LEFT JOIN public.master_subjects ms ON ms.id = c.course_id
  WHERE b.expires_at > now()
    AND (v_is_admin OR b.teacher_id = v_teacher_id);
  RETURN v_sessions;
END;
$$;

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
    'session_id', b.id,
    'class_name', c.class_name,
    'subject_name', ms.subject_name,
    'display_name', b.state->>'display_name',
    'status', b.status,
    'mode', b.state->>'mode',
    'input_mode', b.state->>'input_mode',
    'created_at', b.created_at,
    'state_version', b.state_version,
    'participant_id', p->>'id',
    'participant_kind', p->>'kind',
    'participant_name', COALESCE(p->>'team_name', p->>'display_name'),
    'representative_student_id', p->'representative_student_id'
  ) ORDER BY b.created_at DESC), '[]'::JSONB)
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

REVOKE ALL ON FUNCTION public.active_battle_teacher_rename_session(UUID, TEXT) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.active_battle_teacher_delete_session(UUID) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.active_battle_list_for_teacher() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.active_battle_list_for_student() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.active_battle_teacher_rename_session(UUID, TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION public.active_battle_teacher_delete_session(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.active_battle_list_for_teacher() TO authenticated;
GRANT EXECUTE ON FUNCTION public.active_battle_list_for_student() TO authenticated;
