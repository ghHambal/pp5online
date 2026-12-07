-- Multi-bank source selection for class-first quiz creation.
-- Existing quizzes continue to use quizzes.bank_id when no source rows exist.

CREATE TABLE IF NOT EXISTS public.quiz_source_banks (
  quiz_id UUID NOT NULL REFERENCES public.quizzes(id) ON DELETE CASCADE,
  bank_id UUID NOT NULL REFERENCES public.quiz_banks(id) ON DELETE RESTRICT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (quiz_id, bank_id)
);

CREATE TABLE IF NOT EXISTS public.quiz_pinned_questions (
  quiz_id UUID NOT NULL REFERENCES public.quizzes(id) ON DELETE CASCADE,
  question_id UUID NOT NULL REFERENCES public.quiz_questions(id) ON DELETE RESTRICT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (quiz_id, question_id),
  UNIQUE (quiz_id, sort_order)
);

CREATE INDEX IF NOT EXISTS idx_quiz_source_banks_bank ON public.quiz_source_banks(bank_id, quiz_id);
CREATE INDEX IF NOT EXISTS idx_quiz_pinned_questions_question ON public.quiz_pinned_questions(question_id, quiz_id);

ALTER TABLE public.quiz_source_banks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_pinned_questions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS quiz_source_banks_teacher_read ON public.quiz_source_banks;
CREATE POLICY quiz_source_banks_teacher_read ON public.quiz_source_banks
  FOR SELECT TO authenticated
  USING (
    public.get_user_role() = 'admin'
    OR quiz_id IN (
      SELECT q.id FROM public.quizzes q
      JOIN public.classes c ON c.id = q.class_id
      JOIN public.master_subjects ms ON ms.id = c.course_id
      JOIN public.teachers t ON t.id = ms.teacher_id
      WHERE t.profile_id = auth.uid()
    )
  );

DROP POLICY IF EXISTS quiz_pinned_questions_teacher_read ON public.quiz_pinned_questions;
CREATE POLICY quiz_pinned_questions_teacher_read ON public.quiz_pinned_questions
  FOR SELECT TO authenticated
  USING (
    public.get_user_role() = 'admin'
    OR quiz_id IN (
      SELECT q.id FROM public.quizzes q
      JOIN public.classes c ON c.id = q.class_id
      JOIN public.master_subjects ms ON ms.id = c.course_id
      JOIN public.teachers t ON t.id = ms.teacher_id
      WHERE t.profile_id = auth.uid()
    )
  );

REVOKE ALL ON public.quiz_source_banks, public.quiz_pinned_questions FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.quiz_source_banks, public.quiz_pinned_questions TO authenticated;

-- Writes to both source tables are atomic and restricted to the quiz owner.
CREATE OR REPLACE FUNCTION public.teacher_replace_quiz_question_sources(
  p_quiz_id UUID,
  p_bank_ids UUID[],
  p_question_ids UUID[]
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_is_admin BOOLEAN := public.get_user_role() = 'admin';
  v_question_count INTEGER := COALESCE(cardinality(p_question_ids), 0);
  v_bank_count INTEGER := COALESCE(cardinality(p_bank_ids), 0);
BEGIN
  IF NOT v_is_admin AND NOT EXISTS (
    SELECT 1
    FROM public.quizzes q
    JOIN public.classes c ON c.id = q.class_id
    JOIN public.master_subjects ms ON ms.id = c.course_id
    JOIN public.teachers t ON t.id = ms.teacher_id
    WHERE q.id = p_quiz_id AND t.profile_id = auth.uid()
  ) THEN
    RAISE EXCEPTION 'แบบทดสอบนี้ไม่ใช่ของคุณ';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM public.quizzes q
    WHERE q.id = p_quiz_id AND q.status IN ('draft', 'announced')
      AND NOT EXISTS (SELECT 1 FROM public.quiz_attempts a WHERE a.quiz_id = q.id)
  ) THEN
    RAISE EXCEPTION 'แก้แหล่งข้อสอบได้ก่อนเริ่มสอบเท่านั้น';
  END IF;

  IF v_bank_count > 100 OR v_question_count > 500 THEN
    RAISE EXCEPTION 'เลือกคลังหรือข้อสอบเกินจำนวนที่รองรับ';
  END IF;
  IF v_bank_count = 0 THEN
    RAISE EXCEPTION 'ต้องเลือกคลังข้อสอบอย่างน้อยหนึ่งคลัง';
  END IF;
  IF EXISTS (
    SELECT 1 FROM unnest(COALESCE(p_bank_ids, ARRAY[]::UUID[])) AS x(bank_id)
    WHERE x.bank_id IS NULL
  ) OR EXISTS (
    SELECT 1 FROM unnest(COALESCE(p_question_ids, ARRAY[]::UUID[])) AS x(question_id)
    WHERE x.question_id IS NULL
  ) THEN
    RAISE EXCEPTION 'รายการคลังหรือข้อสอบไม่ถูกต้อง';
  END IF;

  IF EXISTS (
    SELECT 1
    FROM unnest(COALESCE(p_bank_ids, ARRAY[]::UUID[])) AS requested(bank_id)
    LEFT JOIN public.quiz_banks b ON b.id = requested.bank_id
    WHERE b.id IS NULL OR (NOT v_is_admin AND NOT EXISTS (
      SELECT 1 FROM public.teachers t
      WHERE t.id = b.teacher_id AND t.profile_id = auth.uid()
    ))
  ) THEN
    RAISE EXCEPTION 'มีคลังข้อสอบที่คุณไม่มีสิทธิ์ใช้';
  END IF;

  IF EXISTS (
    SELECT 1
    FROM unnest(COALESCE(p_question_ids, ARRAY[]::UUID[])) AS requested(question_id)
    LEFT JOIN public.quiz_questions qq ON qq.id = requested.question_id
    WHERE qq.id IS NULL OR NOT (qq.bank_id = ANY(COALESCE(p_bank_ids, ARRAY[]::UUID[])))
  ) THEN
    RAISE EXCEPTION 'ข้อสอบที่เลือกต้องมาจากคลังที่เลือกไว้';
  END IF;

  DELETE FROM public.quiz_source_banks WHERE quiz_id = p_quiz_id;
  DELETE FROM public.quiz_pinned_questions WHERE quiz_id = p_quiz_id;

  INSERT INTO public.quiz_source_banks (quiz_id, bank_id)
  SELECT p_quiz_id, requested.bank_id
  FROM (SELECT DISTINCT bank_id FROM unnest(p_bank_ids) AS x(bank_id)) requested;

  INSERT INTO public.quiz_pinned_questions (quiz_id, question_id, sort_order)
  SELECT p_quiz_id, requested.question_id, requested.ordinality::INTEGER
  FROM (
    SELECT DISTINCT ON (question_id) question_id, ordinality
    FROM unnest(COALESCE(p_question_ids, ARRAY[]::UUID[])) WITH ORDINALITY AS x(question_id, ordinality)
    ORDER BY question_id, ordinality
  ) requested;
END;
$$;

REVOKE ALL ON FUNCTION public.teacher_replace_quiz_question_sources(UUID, UUID[], UUID[]) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.teacher_replace_quiz_question_sources(UUID, UUID[], UUID[]) TO authenticated;

-- Keep the current makeup window, confirmation, and resume behavior. New quizzes
-- draw pinned questions first, then fill from every selected bank without duplicates.
CREATE OR REPLACE FUNCTION public.start_quiz_attempt(p_quiz_id UUID)
RETURNS public.quiz_attempts
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_student_id INTEGER;
  v_quiz public.quizzes%ROWTYPE;
  v_last public.quiz_attempts%ROWTYPE;
  v_makeup public.quiz_makeup_access%ROWTYPE;
  v_has_makeup_access BOOLEAN := false;
  v_attempt_no INTEGER;
  v_question_ids JSONB := '[]'::jsonb;
  v_pinned_ids UUID[] := ARRAY[]::UUID[];
  v_source_bank_ids UUID[] := ARRAY[]::UUID[];
  v_source_count INTEGER := 0;
  v_needed INTEGER := 0;
  v_choice_order JSONB := '{}'::jsonb;
  v_qid UUID;
  v_nchoices INTEGER;
  v_new public.quiz_attempts%ROWTYPE;
BEGIN
  SELECT s.id INTO v_student_id FROM public.students s WHERE s.profile_id = auth.uid();
  IF v_student_id IS NULL THEN RAISE EXCEPTION 'not a student'; END IF;

  SELECT * INTO v_quiz FROM public.quizzes WHERE id = p_quiz_id;
  IF NOT FOUND THEN RAISE EXCEPTION 'quiz not found'; END IF;
  IF NOT EXISTS (
    SELECT 1 FROM public.class_students cs
    WHERE cs.class_id = v_quiz.class_id AND cs.student_id = v_student_id
  ) THEN
    RAISE EXCEPTION 'นักเรียนไม่มีสิทธิ์สอบในห้องนี้';
  END IF;

  SELECT * INTO v_makeup FROM public.quiz_makeup_access
  WHERE quiz_id = p_quiz_id AND student_id = v_student_id;
  v_has_makeup_access := FOUND;

  SELECT * INTO v_last FROM public.quiz_attempts
  WHERE quiz_id = p_quiz_id AND student_id = v_student_id
  ORDER BY attempt_number DESC LIMIT 1;

  IF v_quiz.status = 'started' THEN
    IF v_quiz.open_at IS NOT NULL AND now() < v_quiz.open_at THEN RAISE EXCEPTION 'quiz has not opened yet'; END IF;
    IF v_quiz.close_at IS NOT NULL AND now() > v_quiz.close_at THEN RAISE EXCEPTION 'quiz is closed'; END IF;
  ELSIF v_quiz.status = 'closed' THEN
    IF NOT v_has_makeup_access THEN RAISE EXCEPTION 'ไม่มีสิทธิ์สอบชดเชยแบบทดสอบนี้'; END IF;
    IF v_last.status IS DISTINCT FROM 'in_progress'
       AND (now() < v_makeup.opened_at OR now() > v_makeup.closes_at) THEN
      RAISE EXCEPTION 'หมดเวลาสอบชดเชยแล้ว';
    END IF;
  ELSE
    RAISE EXCEPTION 'quiz is not open yet';
  END IF;

  IF EXISTS (SELECT 1 FROM public.quiz_student_finalizations WHERE quiz_id = p_quiz_id AND student_id = v_student_id) THEN
    RAISE EXCEPTION 'finalized: student already confirmed final score';
  END IF;

  IF v_last.id IS NOT NULL THEN
    IF v_last.status = 'terminated_violation' THEN RAISE EXCEPTION 'locked: contact your teacher to continue'; END IF;
    IF v_last.status = 'in_progress' THEN RETURN v_last; END IF;
    IF (SELECT count(*) FROM public.quiz_attempts WHERE quiz_id = p_quiz_id AND student_id = v_student_id) >= v_quiz.max_attempts THEN
      RAISE EXCEPTION 'no attempts remaining';
    END IF;
    v_attempt_no := v_last.attempt_number + 1;
  ELSE
    v_attempt_no := 1;
  END IF;

  SELECT COALESCE(array_agg(p.question_id ORDER BY p.sort_order), ARRAY[]::UUID[])
    INTO v_pinned_ids
  FROM public.quiz_pinned_questions p WHERE p.quiz_id = p_quiz_id;

  SELECT COALESCE(array_agg(s.bank_id), ARRAY[]::UUID[])
    INTO v_source_bank_ids
  FROM public.quiz_source_banks s WHERE s.quiz_id = p_quiz_id;

  -- Legacy quizzes have no source rows and continue using their original bank.
  IF cardinality(v_source_bank_ids) = 0 THEN v_source_bank_ids := ARRAY[v_quiz.bank_id]; END IF;
  IF cardinality(v_pinned_ids) > v_quiz.num_questions THEN
    RAISE EXCEPTION 'จำนวนข้อที่เลือกเจาะจงมากกว่าจำนวนข้อสอบที่กำหนด';
  END IF;

  SELECT COALESCE(jsonb_agg(to_jsonb(x.question_id::text) ORDER BY x.ordinality), '[]'::jsonb)
    INTO v_question_ids
  FROM unnest(v_pinned_ids) WITH ORDINALITY AS x(question_id, ordinality);

  v_needed := v_quiz.num_questions - cardinality(v_pinned_ids);
  SELECT count(*) INTO v_source_count
  FROM public.quiz_questions qq
  WHERE qq.bank_id = ANY(v_source_bank_ids)
    AND NOT (qq.id = ANY(v_pinned_ids));
  IF v_source_count < v_needed THEN
    RAISE EXCEPTION 'คลังข้อสอบที่เลือกมีข้อไม่พอสำหรับจำนวนที่ตั้งไว้ (ยังขาด % ข้อ)', v_needed - v_source_count;
  END IF;

  FOR v_qid IN
    SELECT qq.id FROM public.quiz_questions qq
    WHERE qq.bank_id = ANY(v_source_bank_ids) AND NOT (qq.id = ANY(v_pinned_ids))
    ORDER BY CASE WHEN v_quiz.shuffle_questions THEN random() ELSE qq.sort_order::DOUBLE PRECISION END,
             qq.created_at, qq.id
    LIMIT v_needed
  LOOP
    v_question_ids := v_question_ids || to_jsonb(v_qid::text);
  END LOOP;

  IF jsonb_array_length(v_question_ids) <> v_quiz.num_questions THEN
    RAISE EXCEPTION 'question bank does not have enough questions';
  END IF;

  IF v_quiz.shuffle_questions THEN
    SELECT COALESCE(jsonb_agg(to_jsonb(x.qid) ORDER BY random()), '[]'::jsonb)
      INTO v_question_ids
    FROM jsonb_array_elements_text(v_question_ids) AS x(qid);
  END IF;

  IF v_quiz.shuffle_choices THEN
    FOR v_qid IN SELECT jsonb_array_elements_text(v_question_ids)::uuid LOOP
      SELECT jsonb_array_length(qq.choices) INTO v_nchoices FROM public.quiz_questions qq WHERE qq.id = v_qid;
      v_choice_order := v_choice_order || jsonb_build_object(v_qid::text,
        (SELECT jsonb_agg(x) FROM (SELECT generate_series(0, v_nchoices - 1) x ORDER BY random()) s));
    END LOOP;
  END IF;

  INSERT INTO public.quiz_attempts (
    quiz_id, student_id, attempt_number, question_order, choice_order, time_remaining_sec, deadline_at
  ) VALUES (
    p_quiz_id, v_student_id, v_attempt_no, v_question_ids, NULLIF(v_choice_order, '{}'::jsonb),
    v_quiz.time_limit_minutes * 60,
    CASE WHEN v_quiz.time_limit_minutes IS NOT NULL THEN now() + (v_quiz.time_limit_minutes * interval '1 minute') ELSE NULL END
  ) RETURNING * INTO v_new;

  RETURN v_new;
END;
$$;

REVOKE ALL ON FUNCTION public.start_quiz_attempt(UUID) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.start_quiz_attempt(UUID) TO authenticated;
