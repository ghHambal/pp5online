-- Change the former time bonus into a retry for an answer already marked wrong.
-- Keep existing in-progress charges by translating their inventory key.
ALTER TABLE public.quiz_teacher_questions
  ADD COLUMN IF NOT EXISTS resolved_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS resolved_by_teacher_id INTEGER REFERENCES public.teachers(id) ON DELETE SET NULL;

SELECT set_config('app.quiz_trusted_op', 'on', true);
UPDATE public.quiz_attempts
SET bonus_inventory = jsonb_set(
  bonus_inventory - 'extra_time',
  ARRAY['fix_wrong'],
  to_jsonb(COALESCE((bonus_inventory->>'fix_wrong')::INTEGER, 0) + COALESCE((bonus_inventory->>'extra_time')::INTEGER, 0))
)
WHERE COALESCE((bonus_inventory->>'extra_time')::INTEGER, 0) > 0;

CREATE OR REPLACE FUNCTION public.submit_quiz_answer(
  p_attempt_id UUID, p_session_token UUID, p_question_id UUID, p_chosen_index SMALLINT
) RETURNS TABLE(
  accepted BOOLEAN, is_correct BOOLEAN, current_streak SMALLINT,
  bonus_awarded TEXT[], bonus_inventory JSONB
) LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_student_id     INTEGER;
  v_attempt        public.quiz_attempts%ROWTYPE;
  v_quiz           public.quizzes%ROWTYPE;
  v_correct_idx    SMALLINT;
  v_is_correct     BOOLEAN;
  v_prev_correct   BOOLEAN;
  v_was_reanswer   BOOLEAN;
  v_new_streak     SMALLINT;
  v_inventory      JSONB;
  v_awarded        TEXT[] := '{}';
  v_regular        TEXT;
  v_regular_pool   TEXT[];
  v_guard_count    INTEGER;
  v_source_bank_ids UUID[];
BEGIN
  SELECT id INTO v_student_id FROM public.students WHERE profile_id = auth.uid();
  SELECT * INTO v_attempt FROM public.quiz_attempts WHERE id = p_attempt_id FOR UPDATE;
  IF NOT FOUND OR v_attempt.student_id <> v_student_id THEN RAISE EXCEPTION 'not your attempt'; END IF;
  IF v_attempt.status <> 'in_progress' THEN
    RETURN QUERY SELECT false, NULL::boolean, v_attempt.current_streak, v_awarded, v_attempt.bonus_inventory; RETURN;
  END IF;
  IF v_attempt.active_session_token IS DISTINCT FROM p_session_token THEN
    RAISE EXCEPTION 'session_superseded';
  END IF;
  IF v_attempt.deadline_at IS NOT NULL AND now() > v_attempt.deadline_at THEN
    PERFORM public._finalize_quiz_attempt(p_attempt_id, 'submitted');
    RETURN QUERY SELECT false, NULL::boolean, v_attempt.current_streak, v_awarded, v_attempt.bonus_inventory; RETURN;
  END IF;

  SELECT * INTO v_quiz FROM public.quizzes WHERE id = v_attempt.quiz_id;
  SELECT COALESCE(array_agg(s.bank_id), ARRAY[]::UUID[])
    INTO v_source_bank_ids FROM public.quiz_source_banks s WHERE s.quiz_id = v_attempt.quiz_id;
  IF cardinality(v_source_bank_ids) = 0 THEN v_source_bank_ids := ARRAY[v_quiz.bank_id]; END IF;
  IF NOT (v_quiz.lock_on_answer OR v_quiz.instant_feedback_bonus) THEN
    RAISE EXCEPTION 'this quiz does not use per-answer submission';
  END IF;
  IF NOT (v_attempt.question_order @> to_jsonb(p_question_id::text)) THEN
    RAISE EXCEPTION 'question not in this attempt';
  END IF;
  v_was_reanswer := (v_attempt.unlocked_for_edit @> to_jsonb(p_question_id::text));
  v_prev_correct := (v_attempt.answer_correctness ->> p_question_id::text)::boolean;
  IF (v_attempt.answers ? p_question_id::text) AND NOT v_was_reanswer THEN
    RAISE EXCEPTION 'answer already locked';
  END IF;

  SELECT correct_choice_index INTO v_correct_idx FROM public.quiz_questions WHERE id = p_question_id;
  v_is_correct := (p_chosen_index = v_correct_idx);
  v_inventory := v_attempt.bonus_inventory;

  IF v_quiz.instant_feedback_bonus THEN
    IF v_is_correct THEN
      -- Reconfirming a previously correct answer does not inflate a streak.
      v_new_streak := CASE WHEN v_was_reanswer AND v_prev_correct THEN v_attempt.current_streak
                           ELSE v_attempt.current_streak + 1 END;
    ELSE
      -- One earned guard automatically absorbs one wrong answer.
      v_guard_count := COALESCE((v_inventory ->> 'streak_guard')::int, 0);
      IF v_guard_count > 0 THEN
        v_new_streak := v_attempt.current_streak;
        v_inventory := jsonb_set(v_inventory, ARRAY['streak_guard'], to_jsonb(v_guard_count - 1));
      ELSE
        v_new_streak := 0;
      END IF;
    END IF;

    IF v_is_correct AND (NOT v_was_reanswer OR v_prev_correct IS DISTINCT FROM true) AND v_new_streak % 3 = 0 THEN
      v_regular_pool := ARRAY['streak_guard'];
      IF EXISTS (
        SELECT 1 FROM jsonb_array_elements_text(v_attempt.question_order) qid
        JOIN public.quiz_questions qq ON qq.id = qid.value::uuid
        WHERE qid.value <> p_question_id::text
          AND NOT (v_attempt.answers ? qid.value)
          AND jsonb_array_length(qq.choices) >= 3
      ) THEN
        v_regular_pool := array_append(v_regular_pool, 'fifty_fifty');
      END IF;
      IF EXISTS (
        SELECT 1 FROM jsonb_each_text(v_attempt.answer_correctness) result
        WHERE result.value = 'false'
          AND NOT (v_attempt.unlocked_for_edit @> to_jsonb(result.key))
      ) THEN
        v_regular_pool := array_append(v_regular_pool, 'fix_wrong');
      END IF;
      IF EXISTS (
        SELECT 1 FROM jsonb_each_text(v_attempt.answer_correctness) result
        WHERE result.value = 'true'
          AND NOT (v_attempt.unlocked_for_edit @> to_jsonb(result.key))
      ) THEN
        v_regular_pool := array_append(v_regular_pool, 'choose_any');
      END IF;
      IF EXISTS (
        SELECT 1 FROM public.quiz_questions qq
        WHERE qq.bank_id = ANY(v_source_bank_ids)
          AND NOT (v_attempt.question_order @> to_jsonb(qq.id::text))
          AND NOT (qq.id = ANY(COALESCE(v_attempt.replaced_question_ids, ARRAY[]::UUID[])))
      ) THEN
        v_regular_pool := array_append(v_regular_pool, 'replace_question');
      END IF;
      IF EXISTS (
        SELECT 1 FROM jsonb_array_elements_text(v_attempt.question_order) qid
        JOIN public.quiz_questions qq ON qq.id = qid.value::uuid
        WHERE qid.value <> p_question_id::text
          AND NOT (v_attempt.answers ? qid.value)
          AND NULLIF(btrim(qq.hint), '') IS NOT NULL
      ) THEN
        v_regular_pool := array_append(v_regular_pool, 'teacher_hint');
      END IF;
      v_regular := v_regular_pool[floor(random() * array_length(v_regular_pool, 1) + 1)];
      v_inventory := jsonb_set(v_inventory, ARRAY[v_regular], to_jsonb(COALESCE((v_inventory->>v_regular)::int, 0) + 1));
      v_awarded := array_append(v_awarded, v_regular);
    END IF;
    IF v_is_correct AND (NOT v_was_reanswer OR v_prev_correct IS DISTINCT FROM true)
       AND v_new_streak % 6 = 0
       AND EXISTS (
         SELECT 1 FROM jsonb_array_elements_text(v_attempt.question_order) qid
         WHERE qid.value <> p_question_id::text AND NOT (v_attempt.answers ? qid.value)
       ) THEN
      v_inventory := jsonb_set(v_inventory, ARRAY['reveal_answer'], to_jsonb(COALESCE((v_inventory->>'reveal_answer')::int, 0) + 1));
      v_awarded := array_append(v_awarded, 'reveal_answer');
    END IF;
    IF v_is_correct AND (NOT v_was_reanswer OR v_prev_correct IS DISTINCT FROM true)
       AND v_new_streak % 8 = 0 THEN
      v_inventory := jsonb_set(v_inventory, ARRAY['ask_teacher'], to_jsonb(COALESCE((v_inventory->>'ask_teacher')::int, 0) + 1));
      v_awarded := array_append(v_awarded, 'ask_teacher');
    END IF;
  ELSE
    v_new_streak := v_attempt.current_streak;
  END IF;

  PERFORM set_config('app.quiz_trusted_op', 'on', true);
  UPDATE public.quiz_attempts SET
    answers = answers || jsonb_build_object(p_question_id::text, p_chosen_index),
    answer_correctness = answer_correctness || jsonb_build_object(p_question_id::text, v_is_correct),
    unlocked_for_edit = COALESCE((SELECT jsonb_agg(x) FROM jsonb_array_elements(v_attempt.unlocked_for_edit) x
                                    WHERE x <> to_jsonb(p_question_id::text)), '[]'::jsonb),
    current_streak = v_new_streak,
    bonus_inventory = v_inventory
  WHERE id = p_attempt_id;

  RETURN QUERY SELECT true, (CASE WHEN v_quiz.instant_feedback_bonus THEN v_is_correct ELSE NULL END), v_new_streak, v_awarded, v_inventory;
END;
$$;

DROP FUNCTION IF EXISTS public.get_teacher_quiz_questions(UUID);
CREATE FUNCTION public.get_teacher_quiz_questions(p_quiz_id UUID)
RETURNS TABLE(
  id UUID, student_name TEXT, question_number INTEGER, question_text TEXT,
  message TEXT, response TEXT, created_at TIMESTAMPTZ, answered_at TIMESTAMPTZ,
  resolved_at TIMESTAMPTZ
)
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM public.quizzes q
    JOIN public.classes c ON c.id = q.class_id
    JOIN public.master_subjects ms ON ms.id = c.course_id
    JOIN public.teachers t ON t.id = ms.teacher_id
    WHERE q.id = p_quiz_id AND t.profile_id = auth.uid()
  ) THEN RAISE EXCEPTION 'not your quiz'; END IF;
  RETURN QUERY
  SELECT r.id, s.full_name::TEXT, r.question_number, r.question_text,
         r.message, r.response, r.created_at, r.answered_at, r.resolved_at
  FROM public.quiz_teacher_questions r
  JOIN public.students s ON s.id = r.student_id
  WHERE r.quiz_id = p_quiz_id
  ORDER BY r.created_at DESC;
END;
$$;

CREATE OR REPLACE FUNCTION public.resolve_quiz_teacher_question(p_question_id UUID)
RETURNS BOOLEAN LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_teacher_id INTEGER;
  v_updated INTEGER;
BEGIN
  SELECT t.id INTO v_teacher_id
  FROM public.quiz_teacher_questions r
  JOIN public.quizzes q ON q.id = r.quiz_id
  JOIN public.classes c ON c.id = q.class_id
  JOIN public.master_subjects ms ON ms.id = c.course_id
  JOIN public.teachers t ON t.id = ms.teacher_id
  WHERE r.id = p_question_id AND t.profile_id = auth.uid();
  IF v_teacher_id IS NULL THEN RAISE EXCEPTION 'not your quiz'; END IF;
  UPDATE public.quiz_teacher_questions
  SET resolved_at = COALESCE(resolved_at, now()), resolved_by_teacher_id = v_teacher_id
  WHERE id = p_question_id AND resolved_at IS NULL;
  GET DIAGNOSTICS v_updated = ROW_COUNT;
  RETURN v_updated = 1;
END;
$$;

REVOKE ALL ON FUNCTION public.get_teacher_quiz_questions(UUID) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_teacher_quiz_questions(UUID) TO authenticated;
REVOKE ALL ON FUNCTION public.resolve_quiz_teacher_question(UUID) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.resolve_quiz_teacher_question(UUID) TO authenticated;
