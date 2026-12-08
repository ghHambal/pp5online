-- PostgreSQL exposes jsonb_object_keys(), not jsonb_object_length().
-- Use a small helper so progress and state reads can count submitted answer keys.
CREATE OR REPLACE FUNCTION public.active_battle_object_key_count(p_value JSONB)
RETURNS INTEGER
LANGUAGE SQL
IMMUTABLE
PARALLEL SAFE
SET search_path = ''
AS $$
  SELECT count(*)::INTEGER
  FROM jsonb_object_keys(CASE WHEN jsonb_typeof(p_value) = 'object' THEN p_value ELSE '{}'::JSONB END)
$$;

REVOKE ALL ON FUNCTION public.active_battle_object_key_count(JSONB) FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.active_battle_progress(p_session_id UUID)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_student_id INTEGER;
  v_row public.active_battle_sessions%ROWTYPE;
  v_state JSONB;
  v_match JSONB;
  v_matches JSONB;
  v_i INTEGER;
  v_match_count INTEGER;
  v_submitted_count INTEGER;
  v_candidate_count INTEGER;
  v_due BOOLEAN := false;
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'กรุณาเข้าสู่ระบบ'; END IF;
  SELECT * INTO v_row FROM public.active_battle_sessions WHERE id = p_session_id;
  IF NOT FOUND THEN RETURN NULL; END IF;
  SELECT s.id INTO v_student_id FROM public.students s WHERE s.profile_id = v_uid;
  IF NOT (
    EXISTS (SELECT 1 FROM public.teachers t WHERE t.id = v_row.teacher_id AND t.profile_id = v_uid)
    OR public.get_user_role() = 'admin'
    OR EXISTS (
      SELECT 1 FROM jsonb_array_elements(v_row.state->'participants') p,
                   jsonb_array_elements_text(p->'student_ids') sid
      WHERE sid::INTEGER = v_student_id
    )
  ) THEN RAISE EXCEPTION 'คุณไม่มีสิทธิ์ควบคุมสถานะการแข่งขันนี้'; END IF;
  IF v_row.status NOT IN ('qualifying','battle') THEN RETURN jsonb_build_object('status', v_row.status); END IF;

  IF v_row.status = 'qualifying' THEN
    v_candidate_count := jsonb_array_length(v_row.state->'qualification'->'candidate_ids');
    v_submitted_count := public.active_battle_object_key_count(COALESCE(v_row.state->'qualification'->'submissions', '{}'::JSONB));
    v_due := v_submitted_count >= v_candidate_count
      OR (v_row.state->'qualification'->>'deadline_at')::TIMESTAMPTZ <= now();
  ELSE
    SELECT COALESCE(bool_or(
      m->>'status' = 'open' AND (
        public.active_battle_object_key_count(COALESCE(m->'submissions','{}'::JSONB)) >= jsonb_array_length(m->'participant_ids')
        OR (m->>'deadline_at')::TIMESTAMPTZ <= now()
      )
    ), false) INTO v_due
    FROM jsonb_array_elements(v_row.state->'matches') m;
  END IF;
  IF NOT v_due AND v_row.status = 'battle' THEN
    SELECT COALESCE(bool_and(m->>'status' = 'complete'), false), count(*)::INTEGER
      INTO v_due, v_match_count
    FROM jsonb_array_elements(v_row.state->'matches') m;
  END IF;
  IF NOT v_due THEN RETURN jsonb_build_object('status', v_row.status, 'changed', false); END IF;

  SELECT * INTO v_row FROM public.active_battle_sessions WHERE id = p_session_id FOR UPDATE;
  v_state := v_row.state;
  IF v_row.status = 'qualifying' THEN
    v_candidate_count := jsonb_array_length(v_state->'qualification'->'candidate_ids');
    v_submitted_count := public.active_battle_object_key_count(COALESCE(v_state->'qualification'->'submissions', '{}'::JSONB));
    IF v_submitted_count >= v_candidate_count OR (v_state->'qualification'->>'deadline_at')::TIMESTAMPTZ <= now() THEN
      v_state := public.active_battle_close_qualification(v_state);
    END IF;
  ELSIF v_row.status = 'battle' THEN
    v_match_count := jsonb_array_length(v_state->'matches');
    IF v_match_count > 0 THEN
      FOR v_i IN 0..(v_match_count - 1) LOOP
        v_match := v_state->'matches'->v_i;
        IF v_match->>'status' = 'open' AND (
          public.active_battle_object_key_count(COALESCE(v_match->'submissions','{}'::JSONB)) >= jsonb_array_length(v_match->'participant_ids')
          OR (v_match->>'deadline_at')::TIMESTAMPTZ <= now()
        ) THEN
          v_state := public.active_battle_close_match(v_state, v_i);
          IF v_state->>'status' = 'paused' THEN EXIT; END IF;
        END IF;
      END LOOP;
      IF v_state->>'status' = 'battle' THEN
        SELECT COALESCE(bool_and(m->>'status' = 'complete'), false)
          INTO v_due FROM jsonb_array_elements(v_state->'matches') m;
        IF v_due THEN v_state := public.active_battle_build_round(v_state); END IF;
      END IF;
    END IF;
  END IF;
  UPDATE public.active_battle_sessions
    SET status = v_state->>'status', state = v_state,
        expires_at = CASE WHEN v_state->>'status' IN ('completed','cancelled') THEN now() + interval '4 hours' ELSE expires_at END,
        state_version = state_version + 1, updated_at = now()
    WHERE id = p_session_id;
  RETURN jsonb_build_object('status', v_state->>'status', 'changed', true);
END;
$$;

CREATE OR REPLACE FUNCTION public.active_battle_get_state(p_session_id UUID)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_row public.active_battle_sessions%ROWTYPE;
  v_student_id INTEGER;
  v_state JSONB;
  v_my_participant_id TEXT;
  v_my_match JSONB;
  v_matches JSONB;
  v_my_answer_submitted BOOLEAN := false;
  v_submitted_count INTEGER := 0;
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'กรุณาเข้าสู่ระบบ'; END IF;
  DELETE FROM public.active_battle_sessions WHERE expires_at <= now();
  SELECT * INTO v_row FROM public.active_battle_sessions WHERE id = p_session_id;
  IF NOT FOUND THEN RETURN NULL; END IF;
  SELECT s.id INTO v_student_id FROM public.students s WHERE s.profile_id = v_uid;
  IF NOT (
    EXISTS (SELECT 1 FROM public.teachers t WHERE t.id = v_row.teacher_id AND t.profile_id = v_uid)
    OR public.get_user_role() = 'admin'
    OR EXISTS (
      SELECT 1 FROM jsonb_array_elements(v_row.state->'participants') p,
                   jsonb_array_elements(p->'student_ids') sid
      WHERE (sid#>>'{}')::INTEGER = v_student_id
    )
  ) THEN RAISE EXCEPTION 'คุณไม่มีสิทธิ์เข้าร่วมการแข่งขันนี้'; END IF;

  PERFORM public.active_battle_progress(p_session_id);
  SELECT * INTO v_row FROM public.active_battle_sessions WHERE id = p_session_id;
  IF NOT FOUND THEN RETURN NULL; END IF;
  IF v_student_id IS NOT NULL THEN
    SELECT p->>'id' INTO v_my_participant_id
    FROM jsonb_array_elements(v_row.state->'participants') p
    WHERE EXISTS (SELECT 1 FROM jsonb_array_elements_text(p->'student_ids') sid WHERE sid::INTEGER = v_student_id)
    LIMIT 1;
  END IF;

  v_state := v_row.state - 'questions' - 'practice_questions' - 'practice_progress' - 'created_by_profile_id' - 'teacher_device_token';
  IF jsonb_typeof(v_state->'participants') = 'array' THEN
    v_state := jsonb_set(v_state, '{participants}', (
      SELECT COALESCE(jsonb_agg(p - 'device_token' ORDER BY ordinality), '[]'::jsonb)
      FROM jsonb_array_elements(v_state->'participants') WITH ORDINALITY x(p, ordinality)
    ), true);
  END IF;
  IF jsonb_typeof(v_state->'current_question') = 'object' THEN
    v_state := jsonb_set(v_state, '{current_question}', (v_state->'current_question') - 'answer' - 'explanation', true);
  END IF;
  IF jsonb_typeof(v_row.state->'qualification') = 'object' THEN
    v_submitted_count := public.active_battle_object_key_count(COALESCE(v_row.state->'qualification'->'submissions', '{}'::JSONB));
    IF v_student_id IS NULL THEN
      SELECT COALESCE(jsonb_agg(to_jsonb(e.key)), '[]'::JSONB) INTO v_matches
        FROM jsonb_each(COALESCE(v_row.state->'qualification'->'submissions', '{}'::JSONB)) e;
      v_state := jsonb_set(v_state, ARRAY['qualification'],
        ((v_state->'qualification') - 'submissions'::TEXT) || jsonb_build_object('submission_count', v_submitted_count, 'submitted_participant_ids', v_matches), true);
    ELSE
      v_my_answer_submitted := COALESCE(v_row.state->'qualification'->'submissions', '{}'::JSONB) ? v_my_participant_id;
      v_state := jsonb_set(v_state, '{my_can_answer}',
        to_jsonb((v_row.state->'qualification'->'candidate_ids' @> jsonb_build_array(v_my_participant_id)) AND NOT v_my_answer_submitted), true);
      v_state := jsonb_set(v_state, '{my_answer_submitted}', to_jsonb(v_my_answer_submitted), true);
      v_state := jsonb_set(v_state, ARRAY['qualification'],
        ((v_state->'qualification') - 'submissions'::TEXT) || jsonb_build_object('my_answer_submitted', v_my_answer_submitted), true);
    END IF;
  END IF;
  IF jsonb_typeof(v_row.state->'matches') = 'array' THEN
    SELECT m INTO v_my_match FROM jsonb_array_elements(v_row.state->'matches') m
      WHERE m->'participant_ids' @> jsonb_build_array(v_my_participant_id)
      LIMIT 1;
    SELECT COALESCE(jsonb_agg(CASE
      WHEN v_student_id IS NULL OR m->>'id' = v_my_match->>'id' THEN
        CASE WHEN m->>'status' = 'open'
          THEN CASE WHEN v_student_id IS NULL THEN
            (m - 'submissions') || jsonb_build_object('question', m->'question' - 'answer' - 'explanation',
              'submission_count', public.active_battle_object_key_count(COALESCE(m->'submissions','{}'::JSONB)),
              'submitted_participant_ids', COALESCE((SELECT jsonb_agg(to_jsonb(e.key)) FROM jsonb_each(COALESCE(m->'submissions','{}'::JSONB)) e), '[]'::JSONB))
            ELSE (m - 'submissions') || jsonb_build_object('question', m->'question' - 'answer' - 'explanation',
                 'my_answer_submitted', COALESCE((m->'submissions') ? v_my_participant_id, false)) END
          ELSE m END
      ELSE (m - 'question' - 'history' - 'submissions')
      END ORDER BY ordinality), '[]'::JSONB)
      INTO v_matches
    FROM jsonb_array_elements(v_row.state->'matches') WITH ORDINALITY x(m, ordinality);
    v_state := jsonb_set(v_state, '{matches}', v_matches, true);
    IF v_my_match IS NOT NULL THEN
      v_my_answer_submitted := COALESCE((v_my_match->'submissions') ? v_my_participant_id, false);
      v_state := jsonb_set(v_state, '{current_question}',
        CASE WHEN v_my_match->>'status' = 'open' THEN v_my_match->'question' - 'answer' - 'explanation'
             ELSE COALESCE(v_my_match->'question', 'null'::JSONB) END, true);
      v_state := jsonb_set(v_state, '{my_match}',
        CASE WHEN v_my_match->>'status' = 'open'
          THEN (v_my_match - 'submissions') || jsonb_build_object('question', v_my_match->'question' - 'answer' - 'explanation', 'my_answer_submitted', v_my_answer_submitted)
          ELSE v_my_match END, true);
      v_state := jsonb_set(v_state, '{my_can_answer}', to_jsonb(v_my_match->>'status' = 'open' AND NOT v_my_answer_submitted), true);
      v_state := jsonb_set(v_state, '{my_answer_submitted}', to_jsonb(v_my_answer_submitted), true);
    END IF;
  END IF;
  IF v_my_participant_id IS NOT NULL THEN v_state := jsonb_set(v_state, '{my_participant_id}', to_jsonb(v_my_participant_id), true); END IF;
  v_state := jsonb_set(v_state, '{state_version}', to_jsonb(v_row.state_version), true);
  RETURN v_state;
END;
$$;
