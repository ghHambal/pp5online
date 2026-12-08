-- Preserve ACTIVE BATTLE five-level difficulty without widening the shared Quiz bank constraint.
CREATE TABLE public.active_battle_quiz_question_metadata (
  quiz_question_id UUID PRIMARY KEY REFERENCES public.quiz_questions(id) ON DELETE CASCADE,
  difficulty TEXT NOT NULL CHECK (difficulty IN ('easy','normal','hard','expert','legendary')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.active_battle_quiz_question_metadata ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.active_battle_quiz_question_metadata FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.active_battle_get_bank_questions(p_bank_id UUID)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_teacher_id INTEGER;
  v_allowed BOOLEAN;
  v_result JSONB;
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'กรุณาเข้าสู่ระบบ'; END IF;
  SELECT t.id INTO v_teacher_id FROM public.teachers t WHERE t.profile_id = v_uid;
  SELECT COALESCE(v_teacher_id = qb.teacher_id, false)
    OR public.get_user_role() = 'admin'
    OR EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = v_uid AND p.is_also_admin IS TRUE)
    INTO v_allowed
  FROM public.quiz_banks qb WHERE qb.id = p_bank_id;
  IF NOT COALESCE(v_allowed, false) THEN RAISE EXCEPTION 'คุณไม่มีสิทธิ์ใช้คลังคำถามนี้'; END IF;

  SELECT COALESCE(jsonb_agg(question ORDER BY sort_order, created_at), '[]'::JSONB)
    INTO v_result
  FROM (
    SELECT jsonb_build_object(
      'id', qq.id, 'bank_id', qq.bank_id, 'type', 'single_choice',
      'question_text', qq.question_text, 'choices', qq.choices,
      'answer', qq.correct_choice_index, 'correct_choice_index', qq.correct_choice_index,
      'explanation', qq.explanation, 'difficulty', COALESCE(abm.difficulty, qq.difficulty), 'category', qq.category,
      'time_limit_seconds', NULL
    ) AS question, COALESCE(qq.sort_order, 0) AS sort_order, qq.created_at
    FROM public.quiz_questions qq
    LEFT JOIN public.active_battle_quiz_question_metadata abm ON abm.quiz_question_id = qq.id
    WHERE qq.bank_id = p_bank_id
    UNION ALL
    SELECT jsonb_build_object(
      'id', abq.id, 'bank_id', abq.bank_id, 'type', abq.question_type,
      'question_text', abq.question_text, 'question_latex', abq.question_latex,
      'choices', '[]'::JSONB, 'answer', abq.answer_spec,
      'explanation', abq.explanation, 'difficulty', abq.difficulty, 'category', abq.category,
      'time_limit_seconds', abq.time_limit_seconds
    ), 0, abq.created_at
    FROM public.active_battle_question_items abq WHERE abq.bank_id = p_bank_id
  ) q;
  RETURN v_result;
END;
$$;

CREATE OR REPLACE FUNCTION public.active_battle_import_questions_json(p_bank_id UUID, p_questions JSONB)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_teacher_id INTEGER;
  v_is_admin BOOLEAN;
  v_bank_teacher_id INTEGER;
  v_questions JSONB;
  v_item JSONB;
  v_options JSONB;
  v_option JSONB;
  v_choice_texts JSONB;
  v_type TEXT;
  v_text TEXT;
  v_correct JSONB;
  v_correct_index INTEGER;
  v_option_index INTEGER;
  v_id UUID;
  v_imported UUID[] := '{}'::UUID[];
  v_index INTEGER := 0;
  v_numeric_count INTEGER := 0;
  v_choice_count INTEGER := 0;
  v_explanation TEXT;
  v_difficulty TEXT;
  v_category TEXT;
  v_time_limit INTEGER;
  v_answer_spec JSONB;
  v_value NUMERIC;
  v_tolerance NUMERIC;
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'กรุณาเข้าสู่ระบบ'; END IF;
  SELECT t.id INTO v_teacher_id FROM public.teachers t WHERE t.profile_id = v_uid;
  v_is_admin := public.get_user_role() = 'admin'
    OR EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = v_uid AND p.is_also_admin IS TRUE);
  SELECT qb.teacher_id INTO v_bank_teacher_id FROM public.quiz_banks qb WHERE qb.id = p_bank_id;
  IF v_bank_teacher_id IS NULL OR (NOT v_is_admin AND v_bank_teacher_id <> v_teacher_id) THEN
    RAISE EXCEPTION 'คุณไม่มีสิทธิ์นำเข้าคำถามลงคลังนี้';
  END IF;
  v_questions := CASE WHEN jsonb_typeof(p_questions) = 'array' THEN p_questions ELSE p_questions->'questions' END;
  IF jsonb_typeof(v_questions) <> 'array' OR jsonb_array_length(v_questions) NOT BETWEEN 1 AND 500 THEN
    RAISE EXCEPTION 'JSON ต้องมี questions จำนวน 1 ถึง 500 ข้อ';
  END IF;

  IF EXISTS (
    SELECT normalized_question FROM (
      SELECT btrim(regexp_replace(lower(COALESCE(item->>'question', item->>'question_text','')), '[[:space:]]+', ' ', 'g')) AS normalized_question
      FROM jsonb_array_elements(v_questions) item
    ) q
    GROUP BY normalized_question HAVING count(*) > 1
  ) THEN RAISE EXCEPTION 'พบข้อความโจทย์ซ้ำในชุด JSON'; END IF;
  IF EXISTS (
    SELECT NULLIF(btrim(item->>'id'), '') AS question_id
    FROM jsonb_array_elements(v_questions) item
    WHERE NULLIF(btrim(item->>'id'), '') IS NOT NULL
    GROUP BY NULLIF(btrim(item->>'id'), '') HAVING count(*) > 1
  ) THEN RAISE EXCEPTION 'พบ ID คำถามซ้ำในชุด JSON'; END IF;

  FOR v_item IN SELECT value FROM jsonb_array_elements(v_questions) LOOP
    v_index := v_index + 1;
    IF jsonb_typeof(v_item) <> 'object' THEN RAISE EXCEPTION 'ข้อที่ % ต้องเป็น object', v_index; END IF;
    v_text := btrim(COALESCE(v_item->>'question', v_item->>'question_text', ''));
    IF v_text = '' OR length(v_text) > 10000 THEN RAISE EXCEPTION 'ข้อที่ % ไม่มีข้อความโจทย์หรือยาวเกินกำหนด', v_index; END IF;
    v_type := lower(COALESCE(v_item->>'type', 'single_choice'));
    IF v_type NOT IN ('true_false','single_choice','numeric') THEN
      RAISE EXCEPTION 'ข้อที่ % ใช้ประเภท % ซึ่งยังไม่รองรับ (รองรับ true_false, single_choice, numeric)', v_index, v_type;
    END IF;
    v_explanation := NULLIF(btrim(COALESCE(v_item->>'explanation','')), '');
    v_difficulty := COALESCE(v_item->>'difficulty', 'ปานกลาง');
    IF v_difficulty NOT IN ('easy','normal','hard','expert','legendary','ง่าย','ปานกลาง','ยาก') THEN
      RAISE EXCEPTION 'ข้อที่ % ระดับความยากไม่ถูกต้อง', v_index;
    END IF;
    v_category := NULLIF(btrim(COALESCE(v_item->>'category', v_item->>'topic','')), '');
    v_time_limit := NULL;
    IF COALESCE(v_item->>'time_limit', v_item->>'time_limit_seconds') ~ '^[0-9]+$' THEN
      v_time_limit := (COALESCE(v_item->>'time_limit', v_item->>'time_limit_seconds'))::INTEGER;
      IF v_time_limit NOT BETWEEN 3 AND 180 THEN RAISE EXCEPTION 'ข้อที่ % ตั้งเวลาได้ 3 ถึง 180 วินาที', v_index; END IF;
    END IF;

    IF v_type = 'numeric' THEN
      v_correct := COALESCE(v_item->'correct_answer', v_item->'answer', v_item->'correct_choice_index');
      BEGIN
        IF jsonb_typeof(v_correct) = 'object' THEN
          v_value := (v_correct->>'value')::NUMERIC;
          v_tolerance := COALESCE((v_correct->>'tolerance')::NUMERIC, 0);
        ELSE
          v_value := (v_correct#>>'{}')::NUMERIC;
          v_tolerance := 0;
        END IF;
      EXCEPTION WHEN OTHERS THEN RAISE EXCEPTION 'ข้อที่ % ต้องมี correct_answer เป็นตัวเลขหรือ {value,tolerance}', v_index;
      END;
      IF v_value IS NULL OR v_tolerance IS NULL THEN RAISE EXCEPTION 'ข้อที่ % ต้องมีค่าเฉลย numeric และ tolerance ที่ถูกต้อง', v_index; END IF;
      IF v_tolerance < 0 THEN RAISE EXCEPTION 'ข้อที่ % tolerance ต้องไม่ติดลบ', v_index; END IF;
      INSERT INTO public.active_battle_question_items (
        bank_id, question_text, question_latex, question_type, answer_spec,
        explanation, difficulty, category, time_limit_seconds
      ) VALUES (
        p_bank_id, v_text, NULLIF(v_item->>'question_latex',''), 'numeric',
        jsonb_build_object('value', v_value, 'tolerance', v_tolerance),
        v_explanation, v_difficulty, v_category, v_time_limit
      ) RETURNING id INTO v_id;
      v_numeric_count := v_numeric_count + 1;
    ELSE
      v_options := COALESCE(v_item->'options', v_item->'choices');
      IF v_type = 'true_false' AND (
        v_options IS NULL
        OR jsonb_typeof(v_options) <> 'array'
        OR CASE WHEN jsonb_typeof(v_options) = 'array' THEN jsonb_array_length(v_options) = 0 ELSE false END
      ) THEN
        v_options := '[{"id":"true","text":"จริง"},{"id":"false","text":"เท็จ"}]'::JSONB;
      END IF;
      IF jsonb_typeof(v_options) <> 'array' THEN
        RAISE EXCEPTION 'ข้อที่ % ต้องมีตัวเลือก 2 ถึง 5 ตัวเลือก', v_index;
      END IF;
      IF jsonb_array_length(v_options) NOT BETWEEN 2 AND 5 THEN
        RAISE EXCEPTION 'ข้อที่ % ต้องมีตัวเลือก 2 ถึง 5 ตัวเลือก', v_index;
      END IF;
      IF EXISTS (
        SELECT btrim(o->>'id') AS option_id
        FROM jsonb_array_elements(v_options) o
        WHERE jsonb_typeof(o) = 'object' AND NULLIF(btrim(o->>'id'), '') IS NOT NULL
        GROUP BY btrim(o->>'id') HAVING count(*) > 1
      ) THEN RAISE EXCEPTION 'ข้อที่ % มี ID ตัวเลือกซ้ำกัน', v_index; END IF;
      SELECT jsonb_agg(CASE WHEN jsonb_typeof(o) = 'object' THEN to_jsonb(COALESCE(o->>'text', o->>'label','')) ELSE o END ORDER BY ordinality)
        INTO v_choice_texts FROM jsonb_array_elements(v_options) WITH ORDINALITY x(o, ordinality);
      IF EXISTS (SELECT 1 FROM jsonb_array_elements_text(v_choice_texts) t WHERE btrim(t) = '') THEN
        RAISE EXCEPTION 'ข้อที่ % มีตัวเลือกว่าง', v_index;
      END IF;
      v_correct := COALESCE(v_item->'correct_answer', v_item->'answer', v_item->'correct_choice_index');
      IF v_type = 'true_false' AND jsonb_typeof(v_correct) = 'boolean' THEN
        v_correct_index := CASE WHEN (v_correct#>>'{}')::BOOLEAN THEN 0 ELSE 1 END;
      ELSIF jsonb_typeof(v_correct) = 'number' AND v_correct#>>'{}' ~ '^[0-9]+$' THEN
        v_correct_index := (v_correct#>>'{}')::INTEGER;
      ELSE
        v_correct_index := NULL;
        FOR v_option, v_option_index IN
          SELECT o, (ordinality::INTEGER - 1)
          FROM jsonb_array_elements(v_options) WITH ORDINALITY x(o, ordinality)
        LOOP
          IF (jsonb_typeof(v_option) = 'object' AND COALESCE(v_option->>'id', v_option->>'text') = v_correct#>>'{}')
             OR (jsonb_typeof(v_option) = 'string' AND v_option#>>'{}' = v_correct#>>'{}') THEN
            v_correct_index := v_option_index; EXIT;
          END IF;
        END LOOP;
      END IF;
      IF v_correct_index IS NULL OR v_correct_index < 0 OR v_correct_index >= jsonb_array_length(v_choice_texts) THEN
        RAISE EXCEPTION 'ข้อที่ % correct_answer ต้องชี้ไปยังตัวเลือกที่มีอยู่', v_index;
      END IF;
      INSERT INTO public.quiz_questions (
        bank_id, question_text, choices, correct_choice_index, explanation, difficulty, category
      ) VALUES (
        p_bank_id, v_text, v_choice_texts, v_correct_index, v_explanation,
        CASE v_difficulty
          WHEN 'easy' THEN 'ง่าย' WHEN 'normal' THEN 'ปานกลาง' WHEN 'hard' THEN 'ยาก'
          WHEN 'expert' THEN 'ยาก' WHEN 'legendary' THEN 'ยาก'
          ELSE v_difficulty
        END,
        v_category
      ) RETURNING id INTO v_id;
      INSERT INTO public.active_battle_quiz_question_metadata (quiz_question_id, difficulty)
      VALUES (
        v_id,
        CASE v_difficulty
          WHEN 'ง่าย' THEN 'easy' WHEN 'ปานกลาง' THEN 'normal' WHEN 'ยาก' THEN 'hard'
          ELSE v_difficulty
        END
      );
      v_choice_count := v_choice_count + 1;
    END IF;
    v_imported := array_append(v_imported, v_id);
  END LOOP;
  RETURN jsonb_build_object('imported', jsonb_array_length(v_questions), 'choice_questions', v_choice_count,
    'numeric_questions', v_numeric_count, 'question_ids', to_jsonb(v_imported));
END;
$$;
