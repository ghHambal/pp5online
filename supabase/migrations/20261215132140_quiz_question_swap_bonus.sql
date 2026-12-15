-- Allow a student to replace one unanswered question with a random unused question.
ALTER TABLE public.quiz_attempts
  ADD COLUMN IF NOT EXISTS replaced_question_ids UUID[] NOT NULL DEFAULT ARRAY[]::UUID[];

CREATE TABLE public.quiz_teacher_questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  attempt_id UUID NOT NULL REFERENCES public.quiz_attempts(id) ON DELETE CASCADE,
  quiz_id UUID NOT NULL REFERENCES public.quizzes(id) ON DELETE CASCADE,
  student_id INTEGER NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  question_id UUID NOT NULL REFERENCES public.quiz_questions(id) ON DELETE CASCADE,
  question_number INTEGER NOT NULL CHECK (question_number > 0),
  question_text TEXT NOT NULL,
  message TEXT NOT NULL CHECK (char_length(message) BETWEEN 1 AND 500),
  response TEXT CHECK (response IS NULL OR char_length(response) BETWEEN 1 AND 500),
  answered_by_teacher_id INTEGER REFERENCES public.teachers(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  answered_at TIMESTAMPTZ
);

CREATE INDEX quiz_teacher_questions_quiz_pending_idx
  ON public.quiz_teacher_questions (quiz_id, created_at DESC) WHERE response IS NULL;
CREATE INDEX quiz_teacher_questions_attempt_idx
  ON public.quiz_teacher_questions (attempt_id, created_at DESC);
ALTER TABLE public.quiz_teacher_questions ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.quiz_teacher_questions FROM PUBLIC, anon, authenticated;

DROP FUNCTION IF EXISTS public.use_quiz_bonus(UUID, UUID, TEXT, UUID, TEXT);

CREATE OR REPLACE FUNCTION public.prevent_quiz_attempt_tamper()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF current_setting('app.quiz_trusted_op', true) = 'on' THEN RETURN NEW; END IF;
  IF public.get_user_role() = 'admin' THEN RETURN NEW; END IF;
  IF NEW.status                       IS DISTINCT FROM OLD.status
  OR NEW.score_pct                     IS DISTINCT FROM OLD.score_pct
  OR NEW.violation_count               IS DISTINCT FROM OLD.violation_count
  OR NEW.submitted_at                  IS DISTINCT FROM OLD.submitted_at
  OR NEW.terminated_at                 IS DISTINCT FROM OLD.terminated_at
  OR NEW.unlocked_by_teacher_id        IS DISTINCT FROM OLD.unlocked_by_teacher_id
  OR NEW.unlocked_at                   IS DISTINCT FROM OLD.unlocked_at
  OR NEW.unlock_mode                   IS DISTINCT FROM OLD.unlock_mode
  OR NEW.question_order                IS DISTINCT FROM OLD.question_order
  OR NEW.replaced_question_ids         IS DISTINCT FROM OLD.replaced_question_ids
  OR NEW.choice_order                  IS DISTINCT FROM OLD.choice_order
  OR NEW.attempt_number                IS DISTINCT FROM OLD.attempt_number
  OR NEW.quiz_id                       IS DISTINCT FROM OLD.quiz_id
  OR NEW.student_id                    IS DISTINCT FROM OLD.student_id
  OR NEW.active_session_token          IS DISTINCT FROM OLD.active_session_token
  OR NEW.active_session_heartbeat_at   IS DISTINCT FROM OLD.active_session_heartbeat_at
  OR NEW.deadline_at                   IS DISTINCT FROM OLD.deadline_at
  OR NEW.current_streak                IS DISTINCT FROM OLD.current_streak
  OR NEW.bonus_inventory               IS DISTINCT FROM OLD.bonus_inventory
  OR NEW.eliminated_choices            IS DISTINCT FROM OLD.eliminated_choices
  OR NEW.unlocked_for_edit             IS DISTINCT FROM OLD.unlocked_for_edit
  OR NEW.answer_correctness            IS DISTINCT FROM OLD.answer_correctness
  OR NEW.revealed_hints                IS DISTINCT FROM OLD.revealed_hints
  THEN
    RAISE EXCEPTION 'Direct modification of protected quiz_attempts columns is not allowed';
  END IF;
  RETURN NEW;
END;
$$;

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
      IF v_quiz.time_limit_minutes IS NOT NULL THEN
        v_regular_pool := array_append(v_regular_pool, 'extra_time');
      END IF;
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

CREATE OR REPLACE FUNCTION public.ask_quiz_teacher(
  p_attempt_id UUID, p_session_token UUID, p_question_id UUID, p_message TEXT, p_use_wildcard BOOLEAN DEFAULT FALSE
) RETURNS JSONB LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_student_id INTEGER;
  v_attempt public.quiz_attempts%ROWTYPE;
  v_inventory JSONB;
  v_question_number INTEGER;
  v_question_text TEXT;
  v_inventory_key TEXT;
  v_have INTEGER;
BEGIN
  SELECT id INTO v_student_id FROM public.students WHERE profile_id = auth.uid();
  SELECT * INTO v_attempt FROM public.quiz_attempts WHERE id = p_attempt_id FOR UPDATE;
  IF NOT FOUND OR v_student_id IS NULL OR v_attempt.student_id <> v_student_id THEN RAISE EXCEPTION 'not your attempt'; END IF;
  IF v_attempt.status <> 'in_progress' THEN RAISE EXCEPTION 'attempt is not in progress'; END IF;
  IF v_attempt.active_session_token IS DISTINCT FROM p_session_token THEN RAISE EXCEPTION 'session_superseded'; END IF;
  IF v_attempt.deadline_at IS NOT NULL AND now() > v_attempt.deadline_at THEN RAISE EXCEPTION 'time is up'; END IF;
  IF p_message IS NULL OR char_length(btrim(p_message)) NOT BETWEEN 1 AND 500 THEN
    RAISE EXCEPTION 'กรุณาพิมพ์คำถามไม่เกิน 500 ตัวอักษร';
  END IF;
  IF p_use_wildcard THEN
    v_inventory_key := CASE
      WHEN COALESCE((v_attempt.bonus_inventory->>'choose_any')::int, 0) > 0 THEN 'choose_any'
      ELSE 'retry_answer'
    END;
  ELSE
    v_inventory_key := 'ask_teacher';
  END IF;
  v_have := COALESCE((v_attempt.bonus_inventory->>v_inventory_key)::int, 0);
  IF v_have < 1 THEN RAISE EXCEPTION 'no charge available'; END IF;
  SELECT q.ordinality::INTEGER, qq.question_text INTO v_question_number, v_question_text
  FROM jsonb_array_elements_text(v_attempt.question_order) WITH ORDINALITY AS q(question_id, ordinality)
  JOIN public.quiz_questions qq ON qq.id = q.question_id::UUID
  WHERE q.question_id = p_question_id::TEXT;
  IF v_question_number IS NULL THEN RAISE EXCEPTION 'invalid question'; END IF;

  INSERT INTO public.quiz_teacher_questions (
    attempt_id, quiz_id, student_id, question_id, question_number, question_text, message
  ) VALUES (
    v_attempt.id, v_attempt.quiz_id, v_attempt.student_id, p_question_id, v_question_number, v_question_text, btrim(p_message)
  );
  v_inventory := jsonb_set(v_attempt.bonus_inventory, ARRAY[v_inventory_key], to_jsonb(v_have - 1));
  PERFORM set_config('app.quiz_trusted_op', 'on', true);
  UPDATE public.quiz_attempts SET bonus_inventory = v_inventory WHERE id = p_attempt_id;
  RETURN v_inventory;
END;
$$;

CREATE OR REPLACE FUNCTION public.get_my_quiz_teacher_questions(p_attempt_id UUID)
RETURNS TABLE(id UUID, response TEXT, answered_at TIMESTAMPTZ)
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  RETURN QUERY
  SELECT r.id, r.response, r.answered_at
  FROM public.quiz_teacher_questions r
  JOIN public.quiz_attempts a ON a.id = r.attempt_id
  JOIN public.students s ON s.id = a.student_id
  WHERE a.id = p_attempt_id AND s.profile_id = auth.uid()
  ORDER BY r.created_at;
END;
$$;

CREATE OR REPLACE FUNCTION public.get_teacher_quiz_questions(p_quiz_id UUID)
RETURNS TABLE(
  id UUID, student_name TEXT, question_number INTEGER, question_text TEXT,
  message TEXT, response TEXT, created_at TIMESTAMPTZ, answered_at TIMESTAMPTZ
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
         r.message, r.response, r.created_at, r.answered_at
  FROM public.quiz_teacher_questions r
  JOIN public.students s ON s.id = r.student_id
  WHERE r.quiz_id = p_quiz_id
  ORDER BY r.created_at DESC;
END;
$$;

CREATE OR REPLACE FUNCTION public.answer_quiz_teacher_question(p_question_id UUID, p_response TEXT)
RETURNS BOOLEAN LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_teacher_id INTEGER;
  v_updated INTEGER;
BEGIN
  IF p_response IS NULL OR char_length(btrim(p_response)) NOT BETWEEN 1 AND 500 THEN
    RAISE EXCEPTION 'กรุณาพิมพ์คำตอบไม่เกิน 500 ตัวอักษร';
  END IF;
  SELECT t.id INTO v_teacher_id
  FROM public.quiz_teacher_questions r
  JOIN public.quizzes q ON q.id = r.quiz_id
  JOIN public.classes c ON c.id = q.class_id
  JOIN public.master_subjects ms ON ms.id = c.course_id
  JOIN public.teachers t ON t.id = ms.teacher_id
  WHERE r.id = p_question_id AND t.profile_id = auth.uid();
  IF v_teacher_id IS NULL THEN RAISE EXCEPTION 'not your quiz'; END IF;
  UPDATE public.quiz_teacher_questions
  SET response = btrim(p_response), answered_by_teacher_id = v_teacher_id, answered_at = now()
  WHERE id = p_question_id AND response IS NULL;
  GET DIAGNOSTICS v_updated = ROW_COUNT;
  RETURN v_updated = 1;
END;
$$;

REVOKE ALL ON FUNCTION public.ask_quiz_teacher(UUID, UUID, UUID, TEXT, BOOLEAN) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.ask_quiz_teacher(UUID, UUID, UUID, TEXT, BOOLEAN) TO authenticated;
REVOKE ALL ON FUNCTION public.get_my_quiz_teacher_questions(UUID) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_my_quiz_teacher_questions(UUID) TO authenticated;
REVOKE ALL ON FUNCTION public.get_teacher_quiz_questions(UUID) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_teacher_quiz_questions(UUID) TO authenticated;
REVOKE ALL ON FUNCTION public.answer_quiz_teacher_question(UUID, TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.answer_quiz_teacher_question(UUID, TEXT) TO authenticated;

CREATE OR REPLACE FUNCTION public.use_quiz_bonus(
  p_attempt_id UUID, p_session_token UUID, p_bonus_type TEXT, p_question_id UUID DEFAULT NULL,
  p_selected_bonus_type TEXT DEFAULT NULL
) RETURNS TABLE(
  ok BOOLEAN, message TEXT, bonus_inventory JSONB,
  eliminated_indices SMALLINT[], new_time_remaining_sec INTEGER, revealed_index SMALLINT,
  replacement_question JSONB
) LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_student_id  INTEGER;
  v_attempt     public.quiz_attempts%ROWTYPE;
  v_quiz        public.quizzes%ROWTYPE;
  v_have        INTEGER;
  v_choices     JSONB;
  v_correct_idx SMALLINT;
  v_wrong_idx   SMALLINT[];
  v_elim        SMALLINT[];
  v_inventory   JSONB;
  v_hint        TEXT;
  v_effect_type TEXT;
  v_inventory_key TEXT;
  v_source_bank_ids UUID[];
  v_replacement_question_id UUID;
  v_replacement_question JSONB;
  v_replacement_choice_perm JSONB;
  v_choice_order JSONB;
  v_question_order JSONB;
  v_question_position BIGINT;
  v_choice_count INTEGER;
BEGIN
  IF p_bonus_type NOT IN ('fifty_fifty','fix_wrong','extra_time','reveal_answer','teacher_hint','retry_answer','streak_guard','choose_any','replace_question') THEN
    RAISE EXCEPTION 'invalid bonus type';
  END IF;
  IF p_bonus_type = 'choose_any' THEN
    IF p_selected_bonus_type IS NULL OR p_selected_bonus_type NOT IN ('fifty_fifty','fix_wrong','extra_time','teacher_hint','replace_question','streak_guard') THEN
      RAISE EXCEPTION 'invalid selected bonus type';
    END IF;
  ELSIF p_selected_bonus_type IS NOT NULL THEN
    RAISE EXCEPTION 'selected bonus type is only valid for choose_any';
  END IF;
  v_effect_type := CASE WHEN p_bonus_type = 'choose_any' THEN p_selected_bonus_type ELSE p_bonus_type END;
  IF p_bonus_type = 'streak_guard' THEN
    RETURN QUERY SELECT false, 'เกราะรักษาสตรีคทำงานอัตโนมัติเมื่อจำเป็น', NULL::jsonb, NULL::smallint[], NULL::int, NULL::smallint, NULL::jsonb; RETURN;
  END IF;

  SELECT id INTO v_student_id FROM public.students WHERE profile_id = auth.uid();
  SELECT * INTO v_attempt FROM public.quiz_attempts WHERE id = p_attempt_id FOR UPDATE;
  IF NOT FOUND OR v_attempt.student_id <> v_student_id THEN RAISE EXCEPTION 'not your attempt'; END IF;
  IF v_attempt.status <> 'in_progress' THEN
    RETURN QUERY SELECT false, 'attempt is not in progress', v_attempt.bonus_inventory, NULL::smallint[], NULL::int, NULL::smallint, NULL::jsonb; RETURN;
  END IF;
  IF v_attempt.active_session_token IS DISTINCT FROM p_session_token THEN RAISE EXCEPTION 'session_superseded'; END IF;
  IF v_attempt.deadline_at IS NOT NULL AND now() > v_attempt.deadline_at THEN
    PERFORM public._finalize_quiz_attempt(p_attempt_id, 'submitted');
    RETURN QUERY SELECT false, 'time is up', v_attempt.bonus_inventory, NULL::smallint[], NULL::int, NULL::smallint, NULL::jsonb; RETURN;
  END IF;

  SELECT * INTO v_quiz FROM public.quizzes WHERE id = v_attempt.quiz_id;
  IF NOT v_quiz.instant_feedback_bonus THEN RAISE EXCEPTION 'this quiz has no bonus system'; END IF;
  IF p_bonus_type = 'choose_any' THEN
    v_inventory_key := CASE
      WHEN COALESCE((v_attempt.bonus_inventory ->> 'choose_any')::int, 0) > 0 THEN 'choose_any'
      ELSE 'retry_answer'
    END;
    v_have := COALESCE((v_attempt.bonus_inventory ->> v_inventory_key)::int, 0);
  ELSE
    v_have := COALESCE((v_attempt.bonus_inventory ->> p_bonus_type)::int, 0);
    v_inventory_key := p_bonus_type;
  END IF;
  IF v_have < 1 THEN
    RETURN QUERY SELECT false, 'no charge available', v_attempt.bonus_inventory, NULL::smallint[], NULL::int, NULL::smallint, NULL::jsonb; RETURN;
  END IF;

  IF v_effect_type IN ('fifty_fifty','reveal_answer','teacher_hint','retry_answer','fix_wrong','replace_question') THEN
    IF p_question_id IS NULL OR NOT (v_attempt.question_order @> to_jsonb(p_question_id::text)) THEN
      RAISE EXCEPTION 'invalid question';
    END IF;
  END IF;

  IF v_effect_type = 'replace_question' THEN
    IF v_attempt.answers ? p_question_id::text THEN
      RETURN QUERY SELECT false, 'เปลี่ยนได้เฉพาะข้อที่ยังไม่ได้ตอบ', v_attempt.bonus_inventory, NULL::smallint[], NULL::int, NULL::smallint, NULL::jsonb; RETURN;
    END IF;
    SELECT COALESCE(array_agg(s.bank_id), ARRAY[]::UUID[])
      INTO v_source_bank_ids FROM public.quiz_source_banks s WHERE s.quiz_id = v_attempt.quiz_id;
    IF cardinality(v_source_bank_ids) = 0 THEN v_source_bank_ids := ARRAY[v_quiz.bank_id]; END IF;

    SELECT qq.id INTO v_replacement_question_id
    FROM public.quiz_questions qq
    WHERE qq.bank_id = ANY(v_source_bank_ids)
      AND NOT (v_attempt.question_order @> to_jsonb(qq.id::text))
      AND NOT (qq.id = ANY(COALESCE(v_attempt.replaced_question_ids, ARRAY[]::UUID[])))
    ORDER BY random()
    LIMIT 1;
    IF v_replacement_question_id IS NULL THEN
      RETURN QUERY SELECT false, 'ไม่มีข้อใหม่เหลือให้สุ่มจากคลังข้อสอบนี้', v_attempt.bonus_inventory, NULL::smallint[], NULL::int, NULL::smallint, NULL::jsonb; RETURN;
    END IF;

    SELECT q.ordinality INTO v_question_position
    FROM jsonb_array_elements_text(v_attempt.question_order) WITH ORDINALITY AS q(question_id, ordinality)
    WHERE q.question_id = p_question_id::text;
    SELECT jsonb_agg(
      CASE WHEN q.ordinality = v_question_position
        THEN to_jsonb(v_replacement_question_id::text)
        ELSE to_jsonb(q.question_id)
      END ORDER BY q.ordinality
    ) INTO v_question_order
    FROM jsonb_array_elements_text(v_attempt.question_order) WITH ORDINALITY AS q(question_id, ordinality);

    v_choice_order := COALESCE(v_attempt.choice_order, '{}'::jsonb);
    IF v_quiz.shuffle_choices THEN
      SELECT jsonb_array_length(qq.choices) INTO v_choice_count
      FROM public.quiz_questions qq WHERE qq.id = v_replacement_question_id;
      SELECT jsonb_agg(i ORDER BY random()) INTO v_replacement_choice_perm
      FROM generate_series(0, v_choice_count - 1) i;
      v_choice_order := v_choice_order || jsonb_build_object(v_replacement_question_id::text, v_replacement_choice_perm);
    END IF;

    SELECT jsonb_build_object(
      'question_id', qq.id,
      'question_text', qq.question_text,
      'hint', NULL,
      'choices', CASE WHEN v_replacement_choice_perm IS NULL THEN qq.choices ELSE
        (SELECT jsonb_agg(qq.choices -> (perm.idx)::int ORDER BY perm.ord)
         FROM jsonb_array_elements_text(v_replacement_choice_perm) WITH ORDINALITY AS perm(idx, ord)) END,
      'choice_perm', v_replacement_choice_perm,
      'is_correct', NULL,
      'correct_choice_index', NULL,
      'explanation', NULL,
      'hint_available', NULLIF(btrim(qq.hint), '') IS NOT NULL
    ) INTO v_replacement_question
    FROM public.quiz_questions qq WHERE qq.id = v_replacement_question_id;

    v_inventory := jsonb_set(v_attempt.bonus_inventory, ARRAY[v_inventory_key], to_jsonb(v_have - 1));
    PERFORM set_config('app.quiz_trusted_op', 'on', true);
    UPDATE public.quiz_attempts SET
      question_order = v_question_order,
      choice_order = NULLIF(v_choice_order, '{}'::jsonb),
      replaced_question_ids = array_append(COALESCE(replaced_question_ids, ARRAY[]::UUID[]), p_question_id),
      bonus_inventory = v_inventory
    WHERE id = p_attempt_id;
    RETURN QUERY SELECT true, 'ok', v_inventory, NULL::smallint[], NULL::int, NULL::smallint, v_replacement_question; RETURN;

  ELSIF v_effect_type = 'streak_guard' AND p_bonus_type = 'choose_any' THEN
    v_inventory := jsonb_set(v_attempt.bonus_inventory, ARRAY[v_inventory_key], to_jsonb(v_have - 1));
    v_inventory := jsonb_set(v_inventory, ARRAY['streak_guard'], to_jsonb(COALESCE((v_inventory->>'streak_guard')::int, 0) + 1));
    PERFORM set_config('app.quiz_trusted_op', 'on', true);
    UPDATE public.quiz_attempts SET bonus_inventory = v_inventory WHERE id = p_attempt_id;
    RETURN QUERY SELECT true, 'ok', v_inventory, NULL::smallint[], NULL::int, NULL::smallint, NULL::jsonb; RETURN;

  ELSIF v_effect_type = 'fifty_fifty' THEN
    IF v_attempt.answers ? p_question_id::text THEN
      RETURN QUERY SELECT false, 'ข้อนี้ตอบไปแล้ว', v_attempt.bonus_inventory, NULL::smallint[], NULL::int, NULL::smallint, NULL::jsonb; RETURN;
    END IF;
    IF v_attempt.eliminated_choices ? p_question_id::text THEN
      RETURN QUERY SELECT false, 'ใช้ 50/50 กับข้อนี้ไปแล้ว', v_attempt.bonus_inventory, NULL::smallint[], NULL::int, NULL::smallint, NULL::jsonb; RETURN;
    END IF;
    SELECT choices, correct_choice_index INTO v_choices, v_correct_idx FROM public.quiz_questions WHERE id = p_question_id;
    IF jsonb_array_length(v_choices) < 3 THEN
      RETURN QUERY SELECT false, 'ข้อนี้มีตัวเลือกน้อยเกินไปสำหรับ 50/50', v_attempt.bonus_inventory, NULL::smallint[], NULL::int, NULL::smallint, NULL::jsonb; RETURN;
    END IF;
    SELECT array_agg(x ORDER BY random()) INTO v_wrong_idx
      FROM generate_series(0, jsonb_array_length(v_choices) - 1) x WHERE x <> v_correct_idx;
    v_elim := v_wrong_idx[1:LEAST(2, array_length(v_wrong_idx,1) - 1)];
    v_inventory := jsonb_set(v_attempt.bonus_inventory, ARRAY[v_inventory_key], to_jsonb(v_have - 1));
    PERFORM set_config('app.quiz_trusted_op', 'on', true);
    UPDATE public.quiz_attempts SET bonus_inventory = v_inventory,
      eliminated_choices = eliminated_choices || jsonb_build_object(p_question_id::text, to_jsonb(v_elim))
    WHERE id = p_attempt_id;
    RETURN QUERY SELECT true, 'ok', v_inventory, v_elim, NULL::int, NULL::smallint, NULL::jsonb; RETURN;

  ELSIF v_effect_type = 'fix_wrong' THEN
    IF (v_attempt.answer_correctness ->> p_question_id::text) IS DISTINCT FROM 'false'
       OR v_attempt.unlocked_for_edit @> to_jsonb(p_question_id::text) THEN
      RETURN QUERY SELECT false, 'ใช้ได้เฉพาะข้อที่เคยตอบผิดแล้วเท่านั้น', v_attempt.bonus_inventory, NULL::smallint[], NULL::int, NULL::smallint, NULL::jsonb; RETURN;
    END IF;
    v_inventory := jsonb_set(v_attempt.bonus_inventory, ARRAY[v_inventory_key], to_jsonb(v_have - 1));
    PERFORM set_config('app.quiz_trusted_op', 'on', true);
    UPDATE public.quiz_attempts SET bonus_inventory = v_inventory,
      unlocked_for_edit = unlocked_for_edit || to_jsonb(p_question_id::text)
    WHERE id = p_attempt_id;
    RETURN QUERY SELECT true, 'ok', v_inventory, NULL::smallint[], NULL::int, NULL::smallint, NULL::jsonb; RETURN;

  ELSIF v_effect_type = 'retry_answer' THEN
    IF (v_attempt.answer_correctness ->> p_question_id::text) IS DISTINCT FROM 'true'
       OR v_attempt.unlocked_for_edit @> to_jsonb(p_question_id::text) THEN
      RETURN QUERY SELECT false, 'โบนัสนี้ใช้ได้กับข้อที่ตอบถูกและยังไม่เคยปลดล็อกเท่านั้น', v_attempt.bonus_inventory, NULL::smallint[], NULL::int, NULL::smallint, NULL::jsonb; RETURN;
    END IF;
    v_inventory := jsonb_set(v_attempt.bonus_inventory, ARRAY[v_inventory_key], to_jsonb(v_have - 1));
    PERFORM set_config('app.quiz_trusted_op', 'on', true);
    UPDATE public.quiz_attempts SET bonus_inventory = v_inventory,
      unlocked_for_edit = unlocked_for_edit || to_jsonb(p_question_id::text)
    WHERE id = p_attempt_id;
    RETURN QUERY SELECT true, 'ok', v_inventory, NULL::smallint[], NULL::int, NULL::smallint, NULL::jsonb; RETURN;

  ELSIF v_effect_type = 'teacher_hint' THEN
    IF v_attempt.answers ? p_question_id::text THEN
      RETURN QUERY SELECT false, 'ใช้คำใบ้ได้ก่อนตอบข้อนี้เท่านั้น', v_attempt.bonus_inventory, NULL::smallint[], NULL::int, NULL::smallint, NULL::jsonb; RETURN;
    END IF;
    SELECT hint INTO v_hint FROM public.quiz_questions WHERE id = p_question_id AND NULLIF(btrim(hint), '') IS NOT NULL;
    IF v_hint IS NULL THEN
      RETURN QUERY SELECT false, 'ข้อนี้ไม่มีคำใบ้จากครู', v_attempt.bonus_inventory, NULL::smallint[], NULL::int, NULL::smallint, NULL::jsonb; RETURN;
    END IF;
    v_inventory := jsonb_set(v_attempt.bonus_inventory, ARRAY[v_inventory_key], to_jsonb(v_have - 1));
    PERFORM set_config('app.quiz_trusted_op', 'on', true);
    UPDATE public.quiz_attempts SET bonus_inventory = v_inventory,
      revealed_hints = revealed_hints || jsonb_build_object(p_question_id::text, true)
    WHERE id = p_attempt_id;
    RETURN QUERY SELECT true, v_hint, v_inventory, NULL::smallint[], NULL::int, NULL::smallint, NULL::jsonb; RETURN;

  ELSIF v_effect_type = 'extra_time' THEN
    IF v_quiz.time_limit_minutes IS NULL THEN
      RETURN QUERY SELECT false, 'แบบทดสอบนี้ไม่จำกัดเวลา', v_attempt.bonus_inventory, NULL::smallint[], NULL::int, NULL::smallint, NULL::jsonb; RETURN;
    END IF;
    v_inventory := jsonb_set(v_attempt.bonus_inventory, ARRAY[v_inventory_key], to_jsonb(v_have - 1));
    PERFORM set_config('app.quiz_trusted_op', 'on', true);
    UPDATE public.quiz_attempts SET time_remaining_sec = COALESCE(time_remaining_sec, 0) + 30,
      deadline_at = COALESCE(deadline_at, now()) + interval '30 seconds', bonus_inventory = v_inventory
    WHERE id = p_attempt_id RETURNING time_remaining_sec INTO new_time_remaining_sec;
    RETURN QUERY SELECT true, 'ok', v_inventory, NULL::smallint[], new_time_remaining_sec, NULL::smallint, NULL::jsonb; RETURN;

  ELSIF v_effect_type = 'reveal_answer' THEN
    IF v_attempt.answers ? p_question_id::text THEN
      RETURN QUERY SELECT false, 'ข้อนี้ตอบไปแล้ว', v_attempt.bonus_inventory, NULL::smallint[], NULL::int, NULL::smallint, NULL::jsonb; RETURN;
    END IF;
    SELECT correct_choice_index INTO v_correct_idx FROM public.quiz_questions WHERE id = p_question_id;
    v_inventory := jsonb_set(v_attempt.bonus_inventory, ARRAY[v_inventory_key], to_jsonb(v_have - 1));
    PERFORM set_config('app.quiz_trusted_op', 'on', true);
    UPDATE public.quiz_attempts SET bonus_inventory = v_inventory,
      answers = answers || jsonb_build_object(p_question_id::text, v_correct_idx),
      answer_correctness = answer_correctness || jsonb_build_object(p_question_id::text, true)
    WHERE id = p_attempt_id;
    RETURN QUERY SELECT true, 'ok', v_inventory, NULL::smallint[], NULL::int, v_correct_idx, NULL::jsonb; RETURN;
  END IF;
END;
$$;

REVOKE ALL ON FUNCTION public.submit_quiz_answer(UUID, UUID, UUID, SMALLINT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.submit_quiz_answer(UUID, UUID, UUID, SMALLINT) TO authenticated;
REVOKE ALL ON FUNCTION public.use_quiz_bonus(UUID, UUID, TEXT, UUID, TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.use_quiz_bonus(UUID, UUID, TEXT, UUID, TEXT) TO authenticated;
