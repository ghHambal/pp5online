-- Let teachers choose the students who may start a live quiz.
-- A missing target row means the whole class is eligible.

CREATE TABLE IF NOT EXISTS public.quiz_participant_targets (
  quiz_id UUID PRIMARY KEY REFERENCES public.quizzes(id) ON DELETE CASCADE,
  student_ids INTEGER[] NOT NULL,
  selected_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (cardinality(student_ids) BETWEEN 1 AND 1000)
);

ALTER TABLE public.quiz_participant_targets ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.quiz_participant_targets FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.teacher_start_quiz(
  p_quiz_id UUID,
  p_student_ids INTEGER[] DEFAULT NULL
)
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_quiz public.quizzes%ROWTYPE;
  v_student_ids INTEGER[];
  v_selected_count INTEGER;
  v_is_admin BOOLEAN := public.get_user_role() = 'admin';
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

  SELECT * INTO v_quiz FROM public.quizzes WHERE id = p_quiz_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'ไม่พบแบบทดสอบนี้'; END IF;
  IF v_quiz.status <> 'announced' THEN RAISE EXCEPTION 'แบบทดสอบนี้เริ่มหรือปิดไปแล้ว'; END IF;
  IF EXISTS (SELECT 1 FROM public.quiz_attempts a WHERE a.quiz_id = p_quiz_id) THEN
    RAISE EXCEPTION 'แบบทดสอบนี้มีนักเรียนเริ่มทำแล้ว';
  END IF;

  IF p_student_ids IS NULL THEN
    DELETE FROM public.quiz_participant_targets WHERE quiz_id = p_quiz_id;
    SELECT count(*)::INTEGER INTO v_selected_count
    FROM public.class_students cs
    WHERE cs.class_id = v_quiz.class_id AND cs.is_active IS DISTINCT FROM false;
  ELSE
    IF cardinality(p_student_ids) = 0 OR cardinality(p_student_ids) > 1000
       OR EXISTS (SELECT 1 FROM unnest(p_student_ids) AS requested(id) WHERE id IS NULL) THEN
      RAISE EXCEPTION 'รายชื่อนักเรียนที่เลือกไม่ถูกต้อง';
    END IF;

    SELECT array_agg(DISTINCT requested.id ORDER BY requested.id), count(DISTINCT requested.id)::INTEGER
      INTO v_student_ids, v_selected_count
    FROM unnest(p_student_ids) AS requested(id);

    IF EXISTS (
      SELECT 1 FROM unnest(v_student_ids) AS requested(id)
      WHERE NOT EXISTS (
        SELECT 1 FROM public.class_students cs
        WHERE cs.class_id = v_quiz.class_id AND cs.student_id = requested.id
          AND cs.is_active IS DISTINCT FROM false
      )
    ) THEN
      RAISE EXCEPTION 'มีรายชื่อนักเรียนที่ไม่ได้อยู่ในห้องนี้';
    END IF;

    INSERT INTO public.quiz_participant_targets (quiz_id, student_ids, selected_by, updated_at)
    VALUES (p_quiz_id, v_student_ids, auth.uid(), now())
    ON CONFLICT (quiz_id) DO UPDATE
      SET student_ids = EXCLUDED.student_ids,
          selected_by = EXCLUDED.selected_by,
          updated_at = EXCLUDED.updated_at;
  END IF;

  IF COALESCE(v_selected_count, 0) = 0 THEN
    RAISE EXCEPTION 'ห้องนี้ยังไม่มีนักเรียนที่เลือกให้เข้าสอบ';
  END IF;

  UPDATE public.quizzes SET status = 'started', started_at = now() WHERE id = p_quiz_id;
  RETURN v_selected_count;
END;
$$;

REVOKE ALL ON FUNCTION public.teacher_start_quiz(UUID, INTEGER[]) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.teacher_start_quiz(UUID, INTEGER[]) TO authenticated;

CREATE OR REPLACE FUNCTION public.enforce_quiz_participant_target()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_student_ids INTEGER[];
BEGIN
  SELECT t.student_ids INTO v_student_ids
  FROM public.quiz_participant_targets t
  WHERE t.quiz_id = NEW.quiz_id;

  IF v_student_ids IS NOT NULL
     AND NOT (NEW.student_id = ANY(v_student_ids))
     AND NOT EXISTS (
       SELECT 1 FROM public.quiz_makeup_access ma
       WHERE ma.quiz_id = NEW.quiz_id AND ma.student_id = NEW.student_id
     ) THEN
    RAISE EXCEPTION 'คุณไม่ได้อยู่ในรายชื่อผู้มีสิทธิ์สอบแบบทดสอบนี้';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS quiz_attempt_participant_target_guard ON public.quiz_attempts;
CREATE TRIGGER quiz_attempt_participant_target_guard
  BEFORE INSERT ON public.quiz_attempts
  FOR EACH ROW EXECUTE FUNCTION public.enforce_quiz_participant_target();
