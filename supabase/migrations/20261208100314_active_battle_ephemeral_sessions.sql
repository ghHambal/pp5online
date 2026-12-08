-- ACTIVE BATTLE uses the existing teachers/classes/students and quiz_banks.
-- Session state is intentionally temporary; completion/cancellation deletes it.

CREATE TABLE public.active_battle_question_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  bank_id UUID NOT NULL REFERENCES public.quiz_banks(id) ON DELETE CASCADE,
  question_text TEXT NOT NULL CHECK (length(btrim(question_text)) BETWEEN 1 AND 10000),
  question_latex TEXT,
  question_type TEXT NOT NULL DEFAULT 'numeric'
    CHECK (question_type IN ('numeric')),
  answer_spec JSONB NOT NULL,
  explanation TEXT,
  difficulty TEXT CHECK (difficulty IS NULL OR difficulty IN ('easy','normal','hard','expert','legendary','ง่าย','ปานกลาง','ยาก')),
  category TEXT,
  time_limit_seconds INTEGER CHECK (time_limit_seconds IS NULL OR time_limit_seconds BETWEEN 3 AND 180),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT active_battle_numeric_answer_spec CHECK (
    question_type <> 'numeric'
    OR (
      jsonb_typeof(answer_spec->'value') = 'number'
      AND COALESCE((answer_spec->>'tolerance')::numeric, 0) >= 0
    )
  )
);

CREATE INDEX active_battle_question_items_bank_idx
  ON public.active_battle_question_items (bank_id, difficulty, created_at);

ALTER TABLE public.active_battle_question_items ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.active_battle_question_items FROM PUBLIC, anon, authenticated;

CREATE TABLE public.active_battle_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  teacher_id INTEGER NOT NULL REFERENCES public.teachers(id) ON DELETE CASCADE,
  class_id INTEGER NOT NULL REFERENCES public.classes(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'lobby'
    CHECK (status IN ('lobby','qualifying','battle','paused','completed','cancelled')),
  state JSONB NOT NULL,
  state_version BIGINT NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  expires_at TIMESTAMPTZ NOT NULL DEFAULT (now() + interval '4 hours'),
  CONSTRAINT active_battle_state_object CHECK (jsonb_typeof(state) = 'object')
);

CREATE INDEX active_battle_sessions_class_status_idx
  ON public.active_battle_sessions (class_id, status, created_at DESC);
CREATE INDEX active_battle_sessions_expiry_idx
  ON public.active_battle_sessions (expires_at);

-- This aggregate counter is the only persistent participation data. Battle
-- records and answers remain ephemeral; a monthly counter is needed to enforce
-- the supporter usage policy after the session itself has been deleted.
CREATE TABLE public.active_battle_monthly_usage (
  teacher_id INTEGER NOT NULL REFERENCES public.teachers(id) ON DELETE CASCADE,
  usage_month DATE NOT NULL,
  sessions_started INTEGER NOT NULL DEFAULT 0 CHECK (sessions_started >= 0),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (teacher_id, usage_month)
);
ALTER TABLE public.active_battle_monthly_usage ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.active_battle_monthly_usage FROM PUBLIC, anon, authenticated;

ALTER TABLE public.active_battle_sessions
  ADD COLUMN usage_counted BOOLEAN NOT NULL DEFAULT false;

ALTER TABLE public.active_battle_sessions ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.active_battle_sessions FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.active_battle_create_session(
  p_class_id INTEGER,
  p_question_ids UUID[],
  p_mode TEXT,
  p_input_mode TEXT,
  p_team_groups JSONB DEFAULT NULL,
  p_settings JSONB DEFAULT '{}'::jsonb,
  p_practice_question_ids UUID[] DEFAULT NULL
) RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_teacher_id INTEGER;
  v_is_admin BOOLEAN;
  v_roster JSONB;
  v_roster_ids INTEGER[];
  v_group_ids INTEGER[];
  v_participants JSONB;
  v_questions JSONB;
  v_practice_questions JSONB := '[]'::jsonb;
  v_session_id UUID := gen_random_uuid();
  v_settings JSONB;
  v_question_count INTEGER;
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'กรุณาเข้าสู่ระบบ'; END IF;
  SELECT t.id INTO v_teacher_id FROM public.teachers t WHERE t.profile_id = v_uid;
  v_is_admin := public.get_user_role() = 'admin'
    OR EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = v_uid AND p.is_also_admin IS TRUE);

  IF v_teacher_id IS NULL AND NOT v_is_admin THEN
    RAISE EXCEPTION 'เฉพาะครูผู้สอนเท่านั้นที่สร้างการแข่งขันได้';
  END IF;
  IF p_mode NOT IN ('individual','team') THEN RAISE EXCEPTION 'รูปแบบการแข่งขันไม่ถูกต้อง'; END IF;
  IF p_input_mode NOT IN ('student_devices','teacher_tablet') THEN RAISE EXCEPTION 'รูปแบบอุปกรณ์ไม่ถูกต้อง'; END IF;
  IF p_question_ids IS NULL OR cardinality(p_question_ids) < 2 OR cardinality(p_question_ids) > 500 THEN
    RAISE EXCEPTION 'เลือกคำถามได้ตั้งแต่ 2 ถึง 500 ข้อ';
  END IF;

  IF NOT v_is_admin AND NOT EXISTS (
    SELECT 1
    FROM public.classes c
    JOIN public.master_subjects ms ON ms.id = c.course_id
    WHERE c.id = p_class_id
      AND (
        ms.teacher_id = v_teacher_id
        OR EXISTS (
          SELECT 1 FROM public.subject_co_teachers sct
          WHERE sct.subject_id = ms.id AND sct.teacher_id = v_teacher_id
        )
      )
  ) THEN RAISE EXCEPTION 'คุณไม่มีสิทธิ์จัดการแข่งขันในห้องนี้'; END IF;

  IF EXISTS (
    SELECT 1
    FROM unnest(p_question_ids) AS requested(id)
    LEFT JOIN public.quiz_questions qq ON qq.id = requested.id
    LEFT JOIN public.active_battle_question_items abq ON abq.id = requested.id
    LEFT JOIN public.quiz_banks qbank ON qbank.id = qq.bank_id
    LEFT JOIN public.quiz_banks abank ON abank.id = abq.bank_id
    WHERE COALESCE(qbank.id, abank.id) IS NULL
      OR (NOT v_is_admin AND COALESCE(qbank.teacher_id, abank.teacher_id) <> v_teacher_id)
  ) THEN RAISE EXCEPTION 'มีคำถามที่ไม่อยู่ในคลังที่คุณมีสิทธิ์ใช้'; END IF;

  SELECT count(DISTINCT requested.id) INTO v_question_count
  FROM unnest(p_question_ids) AS requested(id)
  WHERE EXISTS (SELECT 1 FROM public.quiz_questions qq WHERE qq.id = requested.id)
     OR EXISTS (SELECT 1 FROM public.active_battle_question_items q WHERE q.id = requested.id);
  IF v_question_count <> cardinality(p_question_ids) THEN RAISE EXCEPTION 'มีคำถามซ้ำหรือไม่พบคำถาม'; END IF;

  IF p_practice_question_ids IS NOT NULL AND cardinality(p_practice_question_ids) > 500 THEN
    RAISE EXCEPTION 'เลือกคำถามฝึกได้ไม่เกิน 500 ข้อ';
  END IF;
  IF p_practice_question_ids IS NOT NULL AND EXISTS (
    SELECT 1
    FROM unnest(p_practice_question_ids) AS requested(id)
    LEFT JOIN public.quiz_questions qq ON qq.id = requested.id
    LEFT JOIN public.active_battle_question_items abq ON abq.id = requested.id
    LEFT JOIN public.quiz_banks qb ON qb.id = qq.bank_id
    LEFT JOIN public.quiz_banks ab ON ab.id = abq.bank_id
    WHERE COALESCE(qb.id, ab.id) IS NULL
      OR (NOT v_is_admin AND COALESCE(qb.teacher_id, ab.teacher_id) <> v_teacher_id)
      OR requested.id = ANY(p_question_ids)
  ) THEN RAISE EXCEPTION 'คำถามฝึกต้องอยู่ในคลังที่คุณมีสิทธิ์และแยกจากชุดแข่งขัน'; END IF;

  IF COALESCE(cardinality(p_practice_question_ids), 0) > 0 THEN
    SELECT count(DISTINCT requested.id) INTO v_question_count
    FROM unnest(p_practice_question_ids) AS requested(id)
    WHERE EXISTS (SELECT 1 FROM public.quiz_questions qq WHERE qq.id = requested.id)
       OR EXISTS (SELECT 1 FROM public.active_battle_question_items q WHERE q.id = requested.id);
    IF v_question_count <> cardinality(p_practice_question_ids) THEN RAISE EXCEPTION 'มีคำถามฝึกซ้ำหรือไม่พบคำถาม'; END IF;
  END IF;

  WITH roster_base AS (
    SELECT cs.student_id, s.full_name, COALESCE(s.image_url, s.photo_url) AS image_url,
           s.student_code,
           row_number() OVER (ORDER BY s.student_code, cs.student_id)::INTEGER AS seat_no
    FROM public.class_students cs
    JOIN public.students s ON s.id = cs.student_id
    WHERE cs.class_id = p_class_id AND cs.is_active IS DISTINCT FROM false
  )
  SELECT COALESCE(array_agg(r.student_id ORDER BY r.student_code, r.student_id), '{}'::INTEGER[]),
         COALESCE(jsonb_agg(jsonb_build_object(
           'id', r.student_id,
           'full_name', r.full_name,
           'image_url', r.image_url,
           'student_code', r.student_code,
           'seat_no', r.seat_no
         ) ORDER BY r.student_code, r.student_id), '[]'::jsonb)
    INTO v_roster_ids, v_roster
  FROM roster_base r;

  IF cardinality(v_roster_ids) < 2 THEN RAISE EXCEPTION 'ห้องนี้มีนักเรียนที่ใช้งานอยู่ไม่ถึง 2 คน'; END IF;

  IF p_mode = 'individual' THEN
    SELECT jsonb_agg(jsonb_build_object(
      'id', gen_random_uuid(), 'kind', 'individual', 'student_ids', jsonb_build_array(r->'id'),
      'members', jsonb_build_array(jsonb_build_object(
        'id', r->'id', 'full_name', r->'full_name', 'display_name', r->'full_name',
        'image_url', r->'image_url', 'student_code', r->'student_code', 'seat_no', r->'seat_no'
      )),
      'display_name', r->'full_name', 'image_url', r->'image_url', 'student_code', r->'student_code',
      'seat_no', r->'seat_no', 'ready', false, 'representative_student_id', r->'id',
      'score', 0, 'qualified', false, 'eliminated', false
    ) ORDER BY (r->>'seat_no')::INTEGER)
      INTO v_participants FROM jsonb_array_elements(v_roster) r;
  ELSE
    IF p_team_groups IS NULL OR jsonb_typeof(p_team_groups) <> 'array' OR jsonb_array_length(p_team_groups) < 2 THEN
      RAISE EXCEPTION 'กรุณาสุ่มอย่างน้อย 2 ทีมก่อนสร้างการแข่งขัน';
    END IF;
    SELECT array_agg(member_id::INTEGER ORDER BY member_id::INTEGER)
      INTO v_group_ids
      FROM jsonb_array_elements(p_team_groups) g,
           jsonb_array_elements_text(g->'student_ids') member_id;
    IF cardinality(v_group_ids) <> cardinality(v_roster_ids)
       OR (SELECT count(DISTINCT x) FROM unnest(v_group_ids) x) <> cardinality(v_roster_ids)
       OR NOT (v_group_ids @> v_roster_ids AND v_roster_ids @> v_group_ids) THEN
      RAISE EXCEPTION 'การแบ่งทีมต้องมีนักเรียนในห้องครบทุกคนและห้ามซ้ำ';
    END IF;
    SELECT jsonb_agg(jsonb_build_object(
      'id', gen_random_uuid(), 'kind', 'team',
      'team_name', COALESCE(NULLIF(btrim(g->>'team_name'), ''), 'ทีม ' || ordinality),
      'student_ids', g->'student_ids',
      'members', (SELECT jsonb_agg(jsonb_build_object(
        'id', r->'id', 'full_name', r->'full_name', 'display_name', r->'full_name',
        'image_url', r->'image_url', 'student_code', r->'student_code', 'seat_no', r->'seat_no'
      ) ORDER BY (r->>'seat_no')::INTEGER)
        FROM jsonb_array_elements(v_roster) r
        WHERE (r->>'id')::INTEGER IN (SELECT jsonb_array_elements_text(g->'student_ids')::INTEGER)),
      'display_name', COALESCE(NULLIF(btrim(g->>'team_name'), ''), 'ทีม ' || ordinality),
      'image_url', NULL, 'ready', false, 'representative_student_id', NULL,
      'score', 0, 'qualified', false, 'eliminated', false
    ) ORDER BY ordinality)
      INTO v_participants FROM jsonb_array_elements(p_team_groups) WITH ORDINALITY groups(g, ordinality);
  END IF;

  SELECT jsonb_agg(q.question ORDER BY random()) INTO v_questions
  FROM (
    SELECT jsonb_build_object(
      'id', qq.id, 'type', 'single_choice', 'question_text', qq.question_text,
      'question_latex', NULL, 'choices', qq.choices,
      'answer', qq.correct_choice_index, 'explanation', qq.explanation,
      'difficulty', qq.difficulty, 'category', qq.category,
      'time_limit_seconds', NULL
    ) AS question
    FROM unnest(p_question_ids) requested(id)
    JOIN public.quiz_questions qq ON qq.id = requested.id
    UNION ALL
    SELECT jsonb_build_object(
      'id', q.id, 'type', q.question_type, 'question_text', q.question_text,
      'question_latex', q.question_latex, 'choices', '[]'::jsonb,
      'answer', q.answer_spec, 'explanation', q.explanation,
      'difficulty', q.difficulty, 'category', q.category,
      'time_limit_seconds', q.time_limit_seconds
    )
    FROM unnest(p_question_ids) requested(id)
    JOIN public.active_battle_question_items q ON q.id = requested.id
  ) q;

  IF COALESCE(cardinality(p_practice_question_ids), 0) > 0 THEN
    SELECT jsonb_agg(q.question ORDER BY random()) INTO v_practice_questions
    FROM (
      SELECT jsonb_build_object(
        'id', qq.id, 'type', 'single_choice', 'question_text', qq.question_text,
        'question_latex', NULL, 'choices', qq.choices,
        'answer', qq.correct_choice_index, 'explanation', qq.explanation,
        'difficulty', qq.difficulty, 'category', qq.category
      ) AS question
      FROM unnest(p_practice_question_ids) requested(id)
      JOIN public.quiz_questions qq ON qq.id = requested.id
      UNION ALL
      SELECT jsonb_build_object(
        'id', q.id, 'type', q.question_type, 'question_text', q.question_text,
        'question_latex', q.question_latex, 'choices', '[]'::jsonb,
        'answer', q.answer_spec, 'explanation', q.explanation,
        'difficulty', q.difficulty, 'category', q.category
      )
      FROM unnest(p_practice_question_ids) requested(id)
      JOIN public.active_battle_question_items q ON q.id = requested.id
    ) q;
  END IF;

  v_settings := jsonb_build_object(
    'qualification_seconds', LEAST(1800, GREATEST(60, COALESCE((p_settings->>'qualification_seconds')::INTEGER, 300))),
    'question_seconds', LEAST(120, GREATEST(5, COALESCE((p_settings->>'question_seconds')::INTEGER, 15))),
    'points_to_win', LEAST(9, GREATEST(1, COALESCE((p_settings->>'points_to_win')::INTEGER, 3))),
    'tie_tolerance_ms', LEAST(1000, GREATEST(0, COALESCE((p_settings->>'tie_tolerance_ms')::INTEGER, 200))),
    'seeding', CASE WHEN p_settings->>'seeding' IN ('strong_vs_strong','mixed') THEN p_settings->>'seeding' ELSE 'mixed' END,
    'qualification_enabled', COALESCE((p_settings->>'qualification_enabled')::BOOLEAN, true),
    'display_name_enabled', true
  );

  INSERT INTO public.active_battle_sessions (id, teacher_id, class_id, state)
  VALUES (
    v_session_id, COALESCE(v_teacher_id, (SELECT ms.teacher_id FROM public.classes c JOIN public.master_subjects ms ON ms.id = c.course_id WHERE c.id = p_class_id)),
    p_class_id,
    jsonb_build_object(
      'status', 'lobby', 'mode', p_mode, 'input_mode', p_input_mode,
      'participants', COALESCE(v_participants, '[]'::jsonb),
      'questions', COALESCE(v_questions, '[]'::jsonb),
      'practice_questions', COALESCE(v_practice_questions, '[]'::jsonb),
      'practice_progress', '{}'::jsonb,
      'settings', v_settings, 'phase', 'lobby', 'round_no', 0,
      'created_by_profile_id', v_uid, 'winner_id', NULL, 'current_match', NULL,
      'question_cursor', 0, 'events', '[]'::jsonb
    )
  );
  RETURN v_session_id;
END;
$$;

-- Resolve the same current-term donation tier used by the existing teacher
-- account flow. This helper is callable only through the trusted RPCs below.
CREATE OR REPLACE FUNCTION public.active_battle_supporter_tier(p_teacher_id INTEGER)
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_semester_start TIMESTAMPTZ;
  v_year INTEGER;
  v_semester INTEGER;
  v_total INTEGER := 0;
  v_selected INTEGER := 0;
  v_amount_tier INTEGER := 0;
BEGIN
  SELECT NULLIF(sc.value, '')::timestamptz INTO v_semester_start
  FROM public.system_config sc WHERE sc.key = 'semester_start';
  SELECT NULLIF(sc.value, '')::INTEGER INTO v_year
  FROM public.system_config sc WHERE sc.key = 'academicYear';
  SELECT NULLIF(sc.value, '')::INTEGER INTO v_semester
  FROM public.system_config sc WHERE sc.key = 'semester';

  SELECT COALESCE(SUM(pr.amount), 0)::INTEGER,
         COALESCE(MAX(pr.donation_tier), 0)::INTEGER
    INTO v_total, v_selected
  FROM public.payment_requests pr
  WHERE pr.teacher_id = p_teacher_id
    AND pr.package_type = 'donation'
    AND pr.status = 'approved'
    AND (
      (v_semester_start IS NULL OR COALESCE(pr.reviewed_at, pr.created_at) >= v_semester_start)
      OR EXISTS (
        SELECT 1 FROM public.supporter_renewal_entitlements sre
        WHERE sre.id = pr.supporter_renewal_entitlement_id
          AND sre.target_academic_year = v_year
          AND sre.target_semester = v_semester
      )
    );

  WITH tiers AS (
    SELECT row_number() OVER (ORDER BY x.ordinality)::INTEGER AS tier,
           split_part(btrim(x.line), '|', 1)::INTEGER AS amount
    FROM regexp_split_to_table(
      COALESCE((SELECT sc.value FROM public.system_config sc WHERE sc.key = 'donationStickerTiers'), ''),
      E'\\n'
    ) WITH ORDINALITY AS x(line, ordinality)
    WHERE split_part(btrim(x.line), '|', 1) ~ '^[0-9]+$'
  )
  SELECT COALESCE(MAX(tier), 0)::INTEGER INTO v_amount_tier
  FROM tiers WHERE amount <= v_total;

  RETURN GREATEST(v_selected, v_amount_tier);
END;
$$;

CREATE OR REPLACE FUNCTION public.active_battle_get_usage()
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_teacher_id INTEGER;
  v_tier INTEGER;
  v_limit INTEGER;
  v_used INTEGER := 0;
  v_month DATE := date_trunc('month', now() AT TIME ZONE 'Asia/Bangkok')::DATE;
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'กรุณาเข้าสู่ระบบ'; END IF;
  SELECT t.id INTO v_teacher_id FROM public.teachers t WHERE t.profile_id = v_uid;
  IF v_teacher_id IS NULL THEN RAISE EXCEPTION 'ไม่พบบัญชีครู'; END IF;
  v_tier := public.active_battle_supporter_tier(v_teacher_id);
  v_limit := CASE WHEN v_tier >= 2 THEN NULL WHEN v_tier = 1 THEN 5 ELSE 3 END;
  SELECT u.sessions_started INTO v_used
  FROM public.active_battle_monthly_usage u
  WHERE u.teacher_id = v_teacher_id AND u.usage_month = v_month;
  RETURN jsonb_build_object(
    'tier', v_tier, 'used', COALESCE(v_used, 0), 'limit', v_limit,
    'unlimited', v_limit IS NULL, 'month', v_month
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.active_battle_answer_is_correct(p_question JSONB, p_answer JSONB)
RETURNS BOOLEAN
LANGUAGE plpgsql
IMMUTABLE
SET search_path = ''
AS $$
DECLARE
  v_expected TEXT := p_question->>'answer';
  v_received TEXT := p_answer#>>'{}';
  v_value NUMERIC;
  v_target NUMERIC;
  v_tolerance NUMERIC;
BEGIN
  IF p_question->>'type' = 'numeric' THEN
    BEGIN
      v_value := v_received::NUMERIC;
      v_target := COALESCE((p_question->'answer'->>'value')::NUMERIC, (p_question->>'answer')::NUMERIC);
      v_tolerance := COALESCE((p_question->'answer'->>'tolerance')::NUMERIC, 0);
      RETURN abs(v_value - v_target) <= v_tolerance;
    EXCEPTION WHEN OTHERS THEN
      RETURN false;
    END;
  END IF;
  RETURN btrim(COALESCE(v_expected, '')) = btrim(COALESCE(v_received, ''));
END;
$$;

CREATE OR REPLACE FUNCTION public.active_battle_build_round(p_state JSONB)
RETURNS JSONB
LANGUAGE plpgsql
SET search_path = ''
AS $$
DECLARE
  v_ids UUID[];
  v_n INTEGER;
  v_i INTEGER;
  v_a UUID;
  v_b UUID;
  v_matches JSONB := '[]'::JSONB;
  v_match JSONB;
  v_question JSONB;
  v_round INTEGER := COALESCE((p_state->>'round_no')::INTEGER, 0) + 1;
  v_deadline TIMESTAMPTZ;
  v_points INTEGER := COALESCE((p_state->'settings'->>'points_to_win')::INTEGER, 3);
  v_seconds INTEGER := COALESCE((p_state->'settings'->>'question_seconds')::INTEGER, 15);
  v_seeding TEXT := COALESCE(p_state->'settings'->>'seeding', 'mixed');
  v_out JSONB := p_state;
BEGIN
  SELECT array_agg((p->>'id')::UUID ORDER BY
      CASE WHEN p->>'seed' ~ '^[0-9]+$' THEN (p->>'seed')::INTEGER END NULLS LAST,
      random()) INTO v_ids
  FROM jsonb_array_elements(p_state->'participants') p
  WHERE COALESCE((p->>'qualified')::BOOLEAN, false) AND NOT COALESCE((p->>'eliminated')::BOOLEAN, false);
  v_n := COALESCE(array_length(v_ids, 1), 0);
  IF v_n = 1 THEN
    RETURN jsonb_set(jsonb_set(jsonb_set(v_out, '{status}', '"completed"'::JSONB, true), '{phase}', '"completed"'::JSONB, true), '{winner_id}', to_jsonb(v_ids[1]::TEXT), true);
  END IF;
  IF v_n < 2 OR v_n % 2 <> 0 THEN
    RETURN jsonb_set(jsonb_set(v_out, '{status}', '"paused"'::JSONB, true), '{pause_reason}', '"bracket_not_even"'::JSONB, true);
  END IF;

  IF jsonb_typeof(v_out->'matches') = 'array' AND jsonb_array_length(v_out->'matches') > 0 THEN
    v_out := jsonb_set(v_out, '{round_history}',
      COALESCE(v_out->'round_history', '[]'::JSONB) || jsonb_build_array(jsonb_build_object(
        'round_no', v_out->'round_no', 'matches', v_out->'matches'
      )), true);
  END IF;

  v_deadline := now() + make_interval(secs => v_seconds);
  FOR v_i IN 1..(v_n / 2) LOOP
    IF v_seeding = 'strong_vs_strong' THEN
      v_a := v_ids[(v_i * 2) - 1]; v_b := v_ids[v_i * 2];
    ELSE
      v_a := v_ids[v_i]; v_b := v_ids[v_n - v_i + 1];
    END IF;
    SELECT q INTO v_question
    FROM jsonb_array_elements(p_state->'questions') q
    ORDER BY random() LIMIT 1;
    IF v_question IS NULL THEN
      RETURN jsonb_set(jsonb_set(v_out, '{status}', '"paused"'::JSONB, true), '{pause_reason}', '"question_pool_empty"'::JSONB, true);
    END IF;
    v_match := jsonb_build_object(
      'id', gen_random_uuid(), 'participant_ids', jsonb_build_array(v_a, v_b),
      'scores', jsonb_build_object(v_a::TEXT, 0, v_b::TEXT, 0),
      'question', v_question, 'question_no', 1,
      'used_question_ids', jsonb_build_array(v_question->'id'),
      'opened_at', now(), 'deadline_at', v_deadline,
      'submissions', '{}'::JSONB, 'status', 'open', 'winner_id', NULL,
      'points_to_win', v_points
    );
    v_matches := v_matches || jsonb_build_array(v_match);
  END LOOP;
  v_out := jsonb_set(v_out, '{matches}', v_matches, true);
  v_out := jsonb_set(v_out, '{round_no}', to_jsonb(v_round), true);
  v_out := jsonb_set(v_out, '{phase}', '"battle"'::JSONB, true);
  v_out := jsonb_set(v_out, '{status}', '"battle"'::JSONB, true);
  v_out := jsonb_set(v_out, '{current_question}', 'null'::JSONB, true);
  v_out := v_out - 'qualification';
  RETURN v_out;
END;
$$;

CREATE OR REPLACE FUNCTION public.active_battle_close_qualification(p_state JSONB)
RETURNS JSONB
LANGUAGE plpgsql
SET search_path = ''
AS $$
DECLARE
  v_qual JSONB := p_state->'qualification';
  v_candidates JSONB := COALESCE(v_qual->'candidate_ids', '[]'::JSONB);
  v_qualified JSONB := COALESCE(v_qual->'qualified_ids', '[]'::JSONB);
  v_submissions JSONB := COALESCE(v_qual->'submissions', '{}'::JSONB);
  v_correct UUID[];
  v_selected JSONB := '[]'::JSONB;
  v_next_candidates JSONB := '[]'::JSONB;
  v_tie_ids JSONB := '[]'::JSONB;
  v_used JSONB := COALESCE(v_qual->'used_question_ids', '[]'::JSONB);
  v_question JSONB;
  v_slots INTEGER := (v_qual->>'target')::INTEGER - jsonb_array_length(v_qualified);
  v_count INTEGER;
  v_i INTEGER;
  v_cutoff_ms INTEGER;
  v_next_ms INTEGER;
  v_tolerance INTEGER := COALESCE((p_state->'settings'->>'tie_tolerance_ms')::INTEGER, 200);
  v_tie BOOLEAN := false;
  v_state JSONB := p_state;
  v_status TEXT;
BEGIN
  SELECT array_agg(e.key::UUID ORDER BY (e.value->>'response_ms')::INTEGER, e.key)
    INTO v_correct
  FROM jsonb_each(v_submissions) e
  WHERE COALESCE((e.value->>'correct')::BOOLEAN, false);
  v_count := COALESCE(array_length(v_correct, 1), 0);

  IF v_count > 0 AND v_slots > 0 THEN
    IF v_count > v_slots THEN
      v_cutoff_ms := (v_submissions->(v_correct[v_slots]::TEXT)->>'response_ms')::INTEGER;
      v_next_ms := (v_submissions->(v_correct[v_slots + 1]::TEXT)->>'response_ms')::INTEGER;
      v_tie := v_next_ms - v_cutoff_ms <= v_tolerance;
    END IF;
    IF v_tie THEN
      IF v_slots > 1 THEN
        FOR v_i IN 1..(v_slots - 1) LOOP v_selected := v_selected || jsonb_build_array(v_correct[v_i]::TEXT); END LOOP;
      END IF;
      FOR v_i IN v_slots..v_count LOOP
        IF (v_submissions->(v_correct[v_i]::TEXT)->>'response_ms')::INTEGER <= v_cutoff_ms + v_tolerance THEN
          v_tie_ids := v_tie_ids || jsonb_build_array(v_correct[v_i]::TEXT);
        ELSE EXIT;
        END IF;
      END LOOP;
      v_next_candidates := v_tie_ids;
    ELSE
      FOR v_i IN 1..LEAST(v_count, v_slots) LOOP v_selected := v_selected || jsonb_build_array(v_correct[v_i]::TEXT); END LOOP;
      SELECT COALESCE(jsonb_agg(c.value), '[]'::JSONB) INTO v_next_candidates
      FROM jsonb_array_elements(v_candidates) c
      WHERE NOT (v_selected @> jsonb_build_array(c.value#>>'{}'));
    END IF;
  ELSE
    v_next_candidates := v_candidates;
  END IF;

  v_qualified := v_qualified || v_selected;
  v_qual := jsonb_set(v_qual, '{qualified_ids}', v_qualified, true);
  v_qual := jsonb_set(v_qual, '{candidate_ids}', v_next_candidates, true);
  v_qual := jsonb_set(v_qual, '{submissions}', '{}'::JSONB, true);
  v_qual := jsonb_set(v_qual, '{tie_break}', to_jsonb(v_tie), true);
  v_used := v_used || jsonb_build_array(p_state->'current_question'->'id');
  v_qual := jsonb_set(v_qual, '{used_question_ids}', v_used, true);
  v_state := jsonb_set(v_state, '{qualification}', v_qual, true);

  IF jsonb_array_length(v_qualified) >= (v_qual->>'target')::INTEGER THEN
    v_state := jsonb_set(v_state, '{participants}', (
      SELECT COALESCE(jsonb_agg(
        CASE WHEN v_qualified @> jsonb_build_array(p->'id') THEN
          jsonb_set(jsonb_set(jsonb_set(p, '{qualified}', 'true'::JSONB, true), '{eliminated}', 'false'::JSONB, true),
            '{seed}', to_jsonb((SELECT x.ordinality::INTEGER FROM jsonb_array_elements(v_qualified) WITH ORDINALITY x(value, ordinality) WHERE x.value#>>'{}' = p->>'id')), true)
        ELSE jsonb_set(jsonb_set(p, '{qualified}', 'false'::JSONB, true), '{eliminated}', 'true'::JSONB, true) END
        ORDER BY ordinality), '[]'::JSONB)
      FROM jsonb_array_elements(v_state->'participants') WITH ORDINALITY x(p, ordinality)
    ), true);
    v_state := v_state - 'qualification';
    RETURN public.active_battle_build_round(v_state);
  END IF;

  IF jsonb_array_length(v_next_candidates) = 0 THEN
    v_state := jsonb_set(v_state, '{status}', '"paused"'::JSONB, true);
    v_state := jsonb_set(v_state, '{phase}', '"paused"'::JSONB, true);
    RETURN jsonb_set(v_state, '{pause_reason}', '"qualification_unfilled"'::JSONB, true);
  END IF;

  SELECT q INTO v_question FROM jsonb_array_elements(v_state->'questions') q
    WHERE NOT (v_used @> jsonb_build_array(q->'id')) ORDER BY random() LIMIT 1;
  IF v_question IS NULL THEN
    v_state := jsonb_set(v_state, '{status}', '"paused"'::JSONB, true);
    v_state := jsonb_set(v_state, '{phase}', '"paused"'::JSONB, true);
    RETURN jsonb_set(v_state, '{pause_reason}', '"qualification_question_pool_empty"'::JSONB, true);
  END IF;
  v_qual := jsonb_set(v_qual, '{opened_at}', to_jsonb(now()), true);
  v_qual := jsonb_set(v_qual, '{deadline_at}', to_jsonb(now() + make_interval(secs => COALESCE((v_state->'settings'->>'qualification_seconds')::INTEGER, 300))), true);
  v_state := jsonb_set(v_state, '{qualification}', v_qual, true);
  RETURN jsonb_set(v_state, '{current_question}', v_question, true);
END;
$$;

CREATE OR REPLACE FUNCTION public.active_battle_close_match(p_state JSONB, p_match_index INTEGER)
RETURNS JSONB
LANGUAGE plpgsql
SET search_path = ''
AS $$
DECLARE
  v_match JSONB := p_state->'matches'->p_match_index;
  v_ids JSONB := v_match->'participant_ids';
  v_subs JSONB := COALESCE(v_match->'submissions', '{}'::JSONB);
  v_a TEXT := v_ids->>0;
  v_b TEXT := v_ids->>1;
  v_sa JSONB := v_subs->v_a;
  v_sb JSONB := v_subs->v_b;
  v_a_correct BOOLEAN := COALESCE((v_sa->>'correct')::BOOLEAN, false);
  v_b_correct BOOLEAN := COALESCE((v_sb->>'correct')::BOOLEAN, false);
  v_scores JSONB := v_match->'scores';
  v_a_score INTEGER := COALESCE((v_scores->>v_a)::INTEGER, 0);
  v_b_score INTEGER := COALESCE((v_scores->>v_b)::INTEGER, 0);
  v_a_ms INTEGER := (v_sa->>'response_ms')::INTEGER;
  v_b_ms INTEGER := (v_sb->>'response_ms')::INTEGER;
  v_tolerance INTEGER := COALESCE((p_state->'settings'->>'tie_tolerance_ms')::INTEGER, 200);
  v_points INTEGER := COALESCE((v_match->>'points_to_win')::INTEGER, 3);
  v_winner TEXT;
  v_loser TEXT;
  v_question JSONB;
  v_used JSONB := COALESCE(v_match->'used_question_ids', '[]'::JSONB);
  v_history JSONB := COALESCE(v_match->'history', '[]'::JSONB);
  v_result JSONB;
  v_state JSONB := p_state;
  v_deadline TIMESTAMPTZ;
BEGIN
  IF v_match IS NULL OR v_match->>'status' <> 'open' THEN RETURN v_state; END IF;
  IF v_a_correct AND NOT v_b_correct THEN v_a_score := v_a_score + 1;
  ELSIF v_b_correct AND NOT v_a_correct THEN v_b_score := v_b_score + 1;
  ELSIF v_a_correct AND v_b_correct THEN
    IF abs(v_a_ms - v_b_ms) > v_tolerance THEN
      IF v_a_ms < v_b_ms THEN v_a_score := v_a_score + 1; ELSE v_b_score := v_b_score + 1; END IF;
    END IF;
  END IF;
  v_scores := jsonb_set(jsonb_set(v_scores, ARRAY[v_a], to_jsonb(v_a_score), true), ARRAY[v_b], to_jsonb(v_b_score), true);
  IF v_a_score >= v_points THEN v_winner := v_a; v_loser := v_b;
  ELSIF v_b_score >= v_points THEN v_winner := v_b; v_loser := v_a;
  END IF;
  v_result := jsonb_build_object(
    'scores', v_scores, 'winner_id', v_winner,
    'a_correct', v_a_correct, 'b_correct', v_b_correct,
    'a_response_ms', v_a_ms, 'b_response_ms', v_b_ms
  );
  v_history := v_history || jsonb_build_array(jsonb_build_object(
    'question', v_match->'question', 'submissions', v_subs, 'result', v_result,
    'closed_at', now()
  ));

  IF v_winner IS NOT NULL THEN
    v_match := jsonb_set(v_match, '{scores}', v_scores, true);
    v_match := jsonb_set(v_match, '{history}', v_history, true);
    v_match := jsonb_set(v_match, '{status}', '"complete"'::JSONB, true);
    v_match := jsonb_set(v_match, '{winner_id}', to_jsonb(v_winner), true);
    v_match := jsonb_set(v_match, '{result}', v_result, true);
    v_match := jsonb_set(v_state, ARRAY['matches', p_match_index::TEXT], v_match, true);
    v_state := jsonb_set(v_match, '{participants}', (
      SELECT COALESCE(jsonb_agg(CASE WHEN p->>'id' = v_loser
        THEN jsonb_set(jsonb_set(p, '{eliminated}', 'true'::JSONB, true), '{qualified}', 'false'::JSONB, true)
        ELSE p END ORDER BY ordinality), '[]'::JSONB)
      FROM jsonb_array_elements(v_match->'participants') WITH ORDINALITY x(p, ordinality)
    ), true);
    RETURN v_state;
  END IF;

  SELECT q INTO v_question FROM jsonb_array_elements(v_state->'questions') q
    WHERE NOT (v_used @> jsonb_build_array(q->'id')) ORDER BY random() LIMIT 1;
  IF v_question IS NULL THEN
    v_match := jsonb_set(v_match, '{scores}', v_scores, true);
    v_match := jsonb_set(v_match, '{history}', v_history, true);
    v_match := jsonb_set(v_match, '{status}', '"paused"'::JSONB, true);
    v_match := jsonb_set(v_match, '{result}', v_result, true);
    v_state := jsonb_set(v_state, '{status}', '"paused"'::JSONB, true);
    v_state := jsonb_set(v_state, '{phase}', '"paused"'::JSONB, true);
    v_state := jsonb_set(v_state, '{pause_reason}', '"match_question_pool_empty"'::JSONB, true);
    RETURN jsonb_set(v_state, ARRAY['matches', p_match_index::TEXT], v_match, true);
  END IF;
  v_used := v_used || jsonb_build_array(v_question->'id');
  v_deadline := now() + make_interval(secs => COALESCE((v_state->'settings'->>'question_seconds')::INTEGER, 15));
  v_match := jsonb_set(v_match, '{scores}', v_scores, true);
  v_match := jsonb_set(v_match, '{history}', v_history, true);
  v_match := jsonb_set(v_match, '{used_question_ids}', v_used, true);
  v_match := jsonb_set(v_match, '{question}', v_question, true);
  v_match := jsonb_set(v_match, '{question_no}', to_jsonb(COALESCE((v_match->>'question_no')::INTEGER,1)+1), true);
  v_match := jsonb_set(v_match, '{opened_at}', to_jsonb(now()), true);
  v_match := jsonb_set(v_match, '{deadline_at}', to_jsonb(v_deadline), true);
  v_match := jsonb_set(v_match, '{submissions}', '{}'::JSONB, true);
  v_match := jsonb_set(v_match, '{result}', v_result, true);
  RETURN jsonb_set(v_state, ARRAY['matches', p_match_index::TEXT], v_match, true);
END;
$$;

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
    v_submitted_count := jsonb_object_length(COALESCE(v_row.state->'qualification'->'submissions', '{}'::JSONB));
    v_due := v_submitted_count >= v_candidate_count
      OR (v_row.state->'qualification'->>'deadline_at')::TIMESTAMPTZ <= now();
  ELSE
    SELECT COALESCE(bool_or(
      m->>'status' = 'open' AND (
        jsonb_object_length(COALESCE(m->'submissions','{}'::JSONB)) >= jsonb_array_length(m->'participant_ids')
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
    v_submitted_count := jsonb_object_length(COALESCE(v_state->'qualification'->'submissions', '{}'::JSONB));
    IF v_submitted_count >= v_candidate_count OR (v_state->'qualification'->>'deadline_at')::TIMESTAMPTZ <= now() THEN
      v_state := public.active_battle_close_qualification(v_state);
    END IF;
  ELSIF v_row.status = 'battle' THEN
    v_match_count := jsonb_array_length(v_state->'matches');
    IF v_match_count > 0 THEN
      FOR v_i IN 0..(v_match_count - 1) LOOP
        v_match := v_state->'matches'->v_i;
        IF v_match->>'status' = 'open' AND (
          jsonb_object_length(COALESCE(v_match->'submissions','{}'::JSONB)) >= jsonb_array_length(v_match->'participant_ids')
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

CREATE OR REPLACE FUNCTION public.active_battle_submit_answer(
  p_session_id UUID, p_participant_id UUID, p_answer JSONB, p_device_token UUID
) RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_student_id INTEGER;
  v_row public.active_battle_sessions%ROWTYPE;
  v_state JSONB;
  v_participant JSONB;
  v_match JSONB;
  v_question JSONB;
  v_correct BOOLEAN;
  v_response_ms INTEGER;
  v_idx INTEGER;
  v_submission JSONB;
  v_submissions JSONB;
BEGIN
  IF v_uid IS NULL OR p_device_token IS NULL THEN RAISE EXCEPTION 'กรุณาเข้าสู่ระบบจากอุปกรณ์ที่เลือก'; END IF;
  IF p_answer IS NULL OR jsonb_typeof(p_answer) NOT IN ('string','number','boolean') OR length(p_answer::TEXT) > 256 THEN
    RAISE EXCEPTION 'รูปแบบคำตอบไม่ถูกต้อง';
  END IF;
  SELECT s.id INTO v_student_id FROM public.students s WHERE s.profile_id = v_uid;
  SELECT * INTO v_row FROM public.active_battle_sessions WHERE id = p_session_id FOR UPDATE;
  IF NOT FOUND OR v_row.status NOT IN ('qualifying','battle') THEN RAISE EXCEPTION 'ตอนนี้ไม่มีข้อที่เปิดรับคำตอบ'; END IF;
  v_state := v_row.state;
  SELECT p INTO v_participant FROM jsonb_array_elements(v_state->'participants') p
    WHERE p->>'id' = p_participant_id::TEXT
      AND EXISTS (SELECT 1 FROM jsonb_array_elements_text(p->'student_ids') sid WHERE sid::INTEGER = v_student_id);
  IF v_participant IS NULL THEN RAISE EXCEPTION 'คุณไม่ได้อยู่ในผู้เข้าแข่งขันนี้'; END IF;
  IF v_state->>'input_mode' <> 'student_devices' THEN RAISE EXCEPTION 'การแข่งขันนี้ให้ส่งคำตอบจากอุปกรณ์ของครู'; END IF;
  IF v_participant->>'kind' = 'team' AND (
      (v_participant->>'representative_student_id')::INTEGER IS DISTINCT FROM v_student_id
      OR v_participant->>'device_token' IS DISTINCT FROM p_device_token::TEXT
    ) THEN RAISE EXCEPTION 'เฉพาะอุปกรณ์ตัวแทนทีมที่เลือกไว้เท่านั้นที่ตอบได้'; END IF;
  IF v_participant->>'kind' = 'individual' AND (
      v_participant->>'device_token' IS DISTINCT FROM p_device_token::TEXT
      OR COALESCE((v_participant->>'ready')::BOOLEAN, false) IS NOT TRUE
    ) THEN RAISE EXCEPTION 'ยืนยันอุปกรณ์นี้ก่อนตอบคำถาม'; END IF;
  v_submission := jsonb_build_object('answer', p_answer, 'submitted_at', now());

  IF v_row.status = 'qualifying' THEN
    IF NOT (v_state->'qualification'->'candidate_ids' @> jsonb_build_array(p_participant_id::TEXT)) THEN
      RAISE EXCEPTION 'คุณผ่านเข้ารอบหรือหมดสิทธิ์คัดเลือกแล้ว';
    END IF;
    IF (v_state->'qualification'->>'deadline_at')::TIMESTAMPTZ <= now() THEN RAISE EXCEPTION 'หมดเวลาข้อนี้แล้ว'; END IF;
    v_submissions := COALESCE(v_state->'qualification'->'submissions', '{}'::JSONB);
    IF v_submissions ? p_participant_id::TEXT THEN
      IF v_submissions->p_participant_id::TEXT->'answer' = p_answer
        THEN RETURN jsonb_build_object('accepted', true, 'already_submitted', true, 'correctness_hidden', true);
        ELSE RAISE EXCEPTION 'ส่งคำตอบข้อนี้ไปแล้วและแก้ไขไม่ได้'; END IF;
    END IF;
    v_question := v_state->'current_question';
    v_correct := public.active_battle_answer_is_correct(v_question, p_answer);
    v_response_ms := GREATEST(0, floor(extract(epoch FROM (now() - (v_state->'qualification'->>'opened_at')::TIMESTAMPTZ)) * 1000)::INTEGER);
    v_submission := v_submission || jsonb_build_object('correct', v_correct, 'response_ms', v_response_ms);
    v_submissions := jsonb_set(v_submissions, ARRAY[p_participant_id::TEXT], v_submission, true);
    v_state := jsonb_set(v_state, '{qualification,submissions}', v_submissions, true);
  ELSE
    SELECT ordinality::INTEGER - 1, m INTO v_idx, v_match
    FROM jsonb_array_elements(v_state->'matches') WITH ORDINALITY x(m, ordinality)
    WHERE m->>'status' = 'open'
      AND m->'participant_ids' @> jsonb_build_array(p_participant_id::TEXT)
    LIMIT 1;
    IF v_match IS NULL THEN RAISE EXCEPTION 'คุณไม่มีคู่แข่งขันที่เปิดรับคำตอบ'; END IF;
    IF (v_match->>'deadline_at')::TIMESTAMPTZ <= now() THEN RAISE EXCEPTION 'หมดเวลาข้อนี้แล้ว'; END IF;
    v_submissions := COALESCE(v_match->'submissions', '{}'::JSONB);
    IF v_submissions ? p_participant_id::TEXT THEN
      IF v_submissions->p_participant_id::TEXT->'answer' = p_answer
        THEN RETURN jsonb_build_object('accepted', true, 'already_submitted', true, 'correctness_hidden', true);
        ELSE RAISE EXCEPTION 'ส่งคำตอบข้อนี้ไปแล้วและแก้ไขไม่ได้'; END IF;
    END IF;
    v_question := v_match->'question';
    v_correct := public.active_battle_answer_is_correct(v_question, p_answer);
    v_response_ms := GREATEST(0, floor(extract(epoch FROM (now() - (v_match->>'opened_at')::TIMESTAMPTZ)) * 1000)::INTEGER);
    v_submission := v_submission || jsonb_build_object('correct', v_correct, 'response_ms', v_response_ms);
    v_submissions := jsonb_set(v_submissions, ARRAY[p_participant_id::TEXT], v_submission, true);
    v_match := jsonb_set(v_match, '{submissions}', v_submissions, true);
    v_state := jsonb_set(v_state, ARRAY['matches', v_idx::TEXT], v_match, true);
  END IF;

  UPDATE public.active_battle_sessions SET state = v_state, state_version = state_version + 1, updated_at = now()
    WHERE id = p_session_id;
  RETURN jsonb_build_object('accepted', true, 'submitted_at', now(), 'correctness_hidden', true);
END;
$$;

CREATE OR REPLACE FUNCTION public.active_battle_submit_teacher_tablet_answer(
  p_session_id UUID, p_participant_id UUID, p_answer JSONB, p_device_token UUID
) RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_row public.active_battle_sessions%ROWTYPE;
  v_state JSONB;
  v_match JSONB;
  v_question JSONB;
  v_correct BOOLEAN;
  v_response_ms INTEGER;
  v_idx INTEGER;
  v_submission JSONB;
  v_submissions JSONB;
BEGIN
  IF v_uid IS NULL OR p_device_token IS NULL THEN RAISE EXCEPTION 'กรุณาเข้าสู่ระบบจาก iPad ของครู'; END IF;
  IF p_answer IS NULL OR jsonb_typeof(p_answer) NOT IN ('string','number','boolean') OR length(p_answer::TEXT) > 256 THEN
    RAISE EXCEPTION 'รูปแบบคำตอบไม่ถูกต้อง';
  END IF;
  SELECT * INTO v_row FROM public.active_battle_sessions WHERE id = p_session_id FOR UPDATE;
  IF NOT FOUND OR v_row.status NOT IN ('qualifying','battle') OR v_row.state->>'input_mode' <> 'teacher_tablet' THEN
    RAISE EXCEPTION 'การแข่งขันนี้ไม่ได้เปิดรับคำตอบจาก iPad ครู';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.teachers t WHERE t.id = v_row.teacher_id AND t.profile_id = v_uid)
     AND public.get_user_role() <> 'admin' THEN
    RAISE EXCEPTION 'เฉพาะครูผู้จัดเท่านั้นที่ควบคุม iPad ได้';
  END IF;
  IF v_row.state->>'teacher_device_token' IS NOT NULL AND v_row.state->>'teacher_device_token' <> p_device_token::TEXT THEN
    RAISE EXCEPTION 'การแข่งขันนี้ผูกกับ iPad อีกเครื่องแล้ว';
  END IF;
  v_state := jsonb_set(v_row.state, '{teacher_device_token}', to_jsonb(p_device_token::TEXT), true);
  v_submission := jsonb_build_object('answer', p_answer, 'submitted_at', now(), 'source', 'teacher_tablet');
  IF v_row.status = 'qualifying' THEN
    IF NOT (v_state->'qualification'->'candidate_ids' @> jsonb_build_array(p_participant_id::TEXT)) THEN
      RAISE EXCEPTION 'ทีมนี้ไม่มีสิทธิ์ตอบรอบคัดเลือก';
    END IF;
    IF (v_state->'qualification'->>'deadline_at')::TIMESTAMPTZ <= now() THEN RAISE EXCEPTION 'หมดเวลาข้อนี้แล้ว'; END IF;
    v_submissions := COALESCE(v_state->'qualification'->'submissions', '{}'::JSONB);
    IF v_submissions ? p_participant_id::TEXT THEN
      IF v_submissions->p_participant_id::TEXT->'answer' = p_answer
        THEN RETURN jsonb_build_object('accepted', true, 'already_submitted', true, 'correctness_hidden', true);
        ELSE RAISE EXCEPTION 'ทีมนี้ส่งคำตอบข้อนี้ไปแล้วและแก้ไขไม่ได้'; END IF;
    END IF;
    v_question := v_state->'current_question';
    v_correct := public.active_battle_answer_is_correct(v_question, p_answer);
    v_response_ms := GREATEST(0, floor(extract(epoch FROM (now() - (v_state->'qualification'->>'opened_at')::TIMESTAMPTZ)) * 1000)::INTEGER);
    v_submission := v_submission || jsonb_build_object('correct', v_correct, 'response_ms', v_response_ms);
    v_submissions := jsonb_set(v_submissions, ARRAY[p_participant_id::TEXT], v_submission, true);
    v_state := jsonb_set(v_state, '{qualification,submissions}', v_submissions, true);
  ELSE
    SELECT ordinality::INTEGER - 1, m INTO v_idx, v_match
    FROM jsonb_array_elements(v_state->'matches') WITH ORDINALITY x(m, ordinality)
    WHERE m->>'status' = 'open' AND m->'participant_ids' @> jsonb_build_array(p_participant_id::TEXT)
    LIMIT 1;
    IF v_match IS NULL THEN RAISE EXCEPTION 'ทีมนี้ไม่มีคู่ที่เปิดรับคำตอบ'; END IF;
    IF (v_match->>'deadline_at')::TIMESTAMPTZ <= now() THEN RAISE EXCEPTION 'หมดเวลาข้อนี้แล้ว'; END IF;
    v_submissions := COALESCE(v_match->'submissions', '{}'::JSONB);
    IF v_submissions ? p_participant_id::TEXT THEN
      IF v_submissions->p_participant_id::TEXT->'answer' = p_answer
        THEN RETURN jsonb_build_object('accepted', true, 'already_submitted', true, 'correctness_hidden', true);
        ELSE RAISE EXCEPTION 'ทีมนี้ส่งคำตอบข้อนี้ไปแล้วและแก้ไขไม่ได้'; END IF;
    END IF;
    v_question := v_match->'question';
    v_correct := public.active_battle_answer_is_correct(v_question, p_answer);
    v_response_ms := GREATEST(0, floor(extract(epoch FROM (now() - (v_match->>'opened_at')::TIMESTAMPTZ)) * 1000)::INTEGER);
    v_submission := v_submission || jsonb_build_object('correct', v_correct, 'response_ms', v_response_ms);
    v_submissions := jsonb_set(v_submissions, ARRAY[p_participant_id::TEXT], v_submission, true);
    v_match := jsonb_set(v_match, '{submissions}', v_submissions, true);
    v_state := jsonb_set(v_state, ARRAY['matches', v_idx::TEXT], v_match, true);
  END IF;
  UPDATE public.active_battle_sessions SET state = v_state, state_version = state_version + 1, updated_at = now()
    WHERE id = p_session_id;
  RETURN jsonb_build_object('accepted', true, 'submitted_at', now(), 'correctness_hidden', true);
END;
$$;

CREATE OR REPLACE FUNCTION public.active_battle_start(p_session_id UUID)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_row public.active_battle_sessions%ROWTYPE;
  v_tier INTEGER;
  v_limit INTEGER;
  v_used INTEGER;
  v_month DATE := date_trunc('month', now() AT TIME ZONE 'Asia/Bangkok')::DATE;
  v_count INTEGER;
  v_target INTEGER := 1;
  v_status TEXT;
  v_state JSONB;
  v_question JSONB;
  v_candidate_ids JSONB;
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'กรุณาเข้าสู่ระบบ'; END IF;
  SELECT * INTO v_row FROM public.active_battle_sessions WHERE id = p_session_id FOR UPDATE;
  IF NOT FOUND OR v_row.status <> 'lobby' THEN RAISE EXCEPTION 'การแข่งขันไม่อยู่ในสถานะรอเริ่ม'; END IF;
  IF NOT EXISTS (
    SELECT 1 FROM public.teachers t WHERE t.id = v_row.teacher_id AND t.profile_id = v_uid
  ) AND public.get_user_role() <> 'admin' THEN
    RAISE EXCEPTION 'เฉพาะครูผู้จัดการแข่งขันเท่านั้นที่เริ่มได้';
  END IF;

  IF NOT v_row.usage_counted THEN
    v_tier := public.active_battle_supporter_tier(v_row.teacher_id);
    v_limit := CASE WHEN v_tier >= 2 THEN NULL WHEN v_tier = 1 THEN 5 ELSE 3 END;
    INSERT INTO public.active_battle_monthly_usage (teacher_id, usage_month, sessions_started)
      VALUES (v_row.teacher_id, v_month, 0)
      ON CONFLICT (teacher_id, usage_month) DO NOTHING;
    SELECT u.sessions_started INTO v_used
      FROM public.active_battle_monthly_usage u
      WHERE u.teacher_id = v_row.teacher_id AND u.usage_month = v_month
      FOR UPDATE;
    IF v_limit IS NOT NULL AND v_used >= v_limit THEN
      RAISE EXCEPTION 'ใช้สิทธิ์ ACTIVE BATTLE ครบ % ครั้งในเดือนนี้แล้ว', v_limit
        USING ERRCODE = 'P0001', DETAIL = jsonb_build_object('code','ACTIVE_BATTLE_MONTHLY_LIMIT','used',v_used,'limit',v_limit,'tier',v_tier)::TEXT;
    END IF;
    UPDATE public.active_battle_monthly_usage
      SET sessions_started = sessions_started + 1, updated_at = now()
      WHERE teacher_id = v_row.teacher_id AND usage_month = v_month;
    UPDATE public.active_battle_sessions SET usage_counted = true WHERE id = p_session_id;
  END IF;

  SELECT jsonb_array_length(v_row.state->'participants') INTO v_count;
  IF v_count < 2 THEN RAISE EXCEPTION 'ต้องมีผู้เข้าแข่งขันอย่างน้อย 2 คน'; END IF;
  WHILE (v_target * 2) <= v_count LOOP v_target := v_target * 2; END LOOP;
  v_state := v_row.state;
  IF COALESCE((v_state->'settings'->>'qualification_enabled')::BOOLEAN, true)
     AND v_count <> v_target THEN
    SELECT q INTO v_question FROM jsonb_array_elements(v_state->'questions') q ORDER BY random() LIMIT 1;
    IF v_question IS NULL THEN RAISE EXCEPTION 'ไม่มีคำถามสำหรับรอบคัดเลือก'; END IF;
    SELECT jsonb_agg(p->'id' ORDER BY (p->>'seat_no')::INTEGER)
      INTO v_candidate_ids FROM jsonb_array_elements(v_state->'participants') p;
    v_status := 'qualifying';
    v_state := jsonb_set(v_state, '{current_question}', v_question, true);
    v_state := jsonb_set(v_state, '{question_cursor}', '1'::JSONB, true);
    v_state := jsonb_set(v_state, '{qualification}', jsonb_build_object(
      'target', v_target, 'candidate_ids', v_candidate_ids,
      'qualified_ids', '[]'::JSONB, 'submissions', '{}'::JSONB,
      'opened_at', now(),
      'deadline_at', now() + make_interval(secs => COALESCE((v_state->'settings'->>'qualification_seconds')::INTEGER, 300)),
      'tie_break', false
    ), true);
    v_state := jsonb_set(v_state, '{status}', to_jsonb(v_status), true);
    v_state := jsonb_set(v_state, '{phase}', to_jsonb(v_status), true);
  ELSE
    v_status := 'battle';
    SELECT COALESCE(jsonb_agg(CASE WHEN p->>'kind' = 'individual'
      THEN jsonb_set(p, '{qualified}', 'true'::JSONB, true)
      ELSE jsonb_set(p, '{qualified}', 'true'::JSONB, true) END ORDER BY ordinality), '[]'::JSONB)
      INTO v_candidate_ids
      FROM jsonb_array_elements(v_state->'participants') WITH ORDINALITY x(p, ordinality);
    v_state := jsonb_set(v_state, '{participants}', v_candidate_ids, true);
    v_state := jsonb_set(v_state, '{phase}', '"battle"'::JSONB, true);
    v_state := public.active_battle_build_round(v_state);
    v_status := v_state->>'status';
  END IF;
  UPDATE public.active_battle_sessions
    SET status = v_status,
        state = v_state,
        state_version = state_version + 1, updated_at = now()
    WHERE id = p_session_id;
  RETURN jsonb_build_object('status', v_status, 'participant_count', v_count, 'bracket_size', v_target);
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
    v_submitted_count := jsonb_object_length(COALESCE(v_row.state->'qualification'->'submissions', '{}'::JSONB));
    IF v_student_id IS NULL THEN
      SELECT COALESCE(jsonb_agg(to_jsonb(e.key)), '[]'::JSONB) INTO v_matches
        FROM jsonb_each(COALESCE(v_row.state->'qualification'->'submissions', '{}'::JSONB)) e;
      v_state := jsonb_set(v_state, ARRAY['qualification'],
        (v_state->'qualification' - 'submissions') || jsonb_build_object('submission_count', v_submitted_count, 'submitted_participant_ids', v_matches), true);
    ELSE
      v_my_answer_submitted := COALESCE(v_row.state->'qualification'->'submissions', '{}'::JSONB) ? v_my_participant_id;
      v_state := jsonb_set(v_state, '{my_can_answer}',
        to_jsonb((v_row.state->'qualification'->'candidate_ids' @> jsonb_build_array(v_my_participant_id)) AND NOT v_my_answer_submitted), true);
      v_state := jsonb_set(v_state, '{my_answer_submitted}', to_jsonb(v_my_answer_submitted), true);
      v_state := jsonb_set(v_state, ARRAY['qualification'],
        (v_state->'qualification' - 'submissions') || jsonb_build_object('my_answer_submitted', v_my_answer_submitted), true);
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
              'submission_count', jsonb_object_length(COALESCE(m->'submissions','{}'::JSONB)),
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
    AND b.status IN ('lobby','qualifying','battle','paused')
    AND EXISTS (
      SELECT 1 FROM jsonb_array_elements_text(p->'student_ids') sid
      WHERE sid::INTEGER = v_student_id
    );
  RETURN v_result;
END;
$$;

CREATE OR REPLACE FUNCTION public.active_battle_set_display_name(
  p_session_id UUID, p_participant_id UUID, p_display_name TEXT
) RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_student_id INTEGER;
  v_row public.active_battle_sessions%ROWTYPE;
  v_participant JSONB;
BEGIN
  IF v_uid IS NULL OR length(btrim(COALESCE(p_display_name,''))) NOT BETWEEN 1 AND 32 THEN
    RAISE EXCEPTION 'ชื่อต้องมี 1 ถึง 32 ตัวอักษร';
  END IF;
  SELECT s.id INTO v_student_id FROM public.students s WHERE s.profile_id = v_uid;
  SELECT * INTO v_row FROM public.active_battle_sessions WHERE id = p_session_id FOR UPDATE;
  IF NOT FOUND OR v_row.status <> 'lobby' THEN RAISE EXCEPTION 'ตั้งชื่อได้เฉพาะก่อนเริ่มการแข่งขัน'; END IF;
  SELECT p INTO v_participant FROM jsonb_array_elements(v_row.state->'participants') p
    WHERE p->>'id' = p_participant_id::TEXT AND p->>'kind' = 'individual'
      AND (p->'student_ids'->>0)::INTEGER = v_student_id;
  IF v_participant IS NULL THEN RAISE EXCEPTION 'คุณไม่มีสิทธิ์ตั้งชื่อผู้เข้าแข่งขันนี้'; END IF;
  UPDATE public.active_battle_sessions SET
    state = jsonb_set(state, ARRAY['participants'], (
      SELECT jsonb_agg(CASE WHEN p->>'id' = p_participant_id::TEXT
        THEN jsonb_set(p, '{display_name}', to_jsonb(btrim(p_display_name)), true)
        ELSE p END ORDER BY ordinality)
      FROM jsonb_array_elements(state->'participants') WITH ORDINALITY x(p, ordinality)
    ), true), state_version = state_version + 1, updated_at = now()
  WHERE id = p_session_id;
END;
$$;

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
      'explanation', qq.explanation, 'difficulty', qq.difficulty, 'category', qq.category,
      'time_limit_seconds', NULL
    ) AS question, COALESCE(qq.sort_order, 0) AS sort_order, qq.created_at
    FROM public.quiz_questions qq WHERE qq.bank_id = p_bank_id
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
    IF v_difficulty NOT IN ('easy','normal','hard','expert','legendary','ง่าย','ปานกลาง','ยาก') THEN v_difficulty := 'ปานกลาง'; END IF;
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
        RAISE EXCEPTION 'ข้อที่ % ต้องมีตัวเลือก 2 ถึง 6 ตัวเลือก', v_index;
      END IF;
      IF jsonb_array_length(v_options) NOT BETWEEN 2 AND 6 THEN
        RAISE EXCEPTION 'ข้อที่ % ต้องมีตัวเลือก 2 ถึง 6 ตัวเลือก', v_index;
      END IF;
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
        p_bank_id, v_text, v_choice_texts, v_correct_index, v_explanation, v_difficulty, v_category
      ) RETURNING id INTO v_id;
      v_choice_count := v_choice_count + 1;
    END IF;
    v_imported := array_append(v_imported, v_id);
  END LOOP;
  RETURN jsonb_build_object('imported', jsonb_array_length(v_questions), 'choice_questions', v_choice_count,
    'numeric_questions', v_numeric_count, 'question_ids', to_jsonb(v_imported));
END;
$$;

CREATE OR REPLACE FUNCTION public.active_battle_get_practice_question(p_session_id UUID)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_student_id INTEGER;
  v_row public.active_battle_sessions%ROWTYPE;
  v_participant JSONB;
  v_progress JSONB;
  v_index INTEGER;
  v_question JSONB;
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'กรุณาเข้าสู่ระบบ'; END IF;
  SELECT s.id INTO v_student_id FROM public.students s WHERE s.profile_id = v_uid;
  SELECT * INTO v_row FROM public.active_battle_sessions WHERE id = p_session_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'ไม่พบห้องแข่งขัน'; END IF;
  SELECT p INTO v_participant FROM jsonb_array_elements(v_row.state->'participants') p
    WHERE EXISTS (SELECT 1 FROM jsonb_array_elements_text(p->'student_ids') sid WHERE sid::INTEGER = v_student_id);
  IF v_participant IS NULL OR v_participant->>'eliminated' <> 'true' THEN
    RAISE EXCEPTION 'Practice Zone เปิดให้ผู้ที่ตกรอบแล้วเท่านั้น';
  END IF;
  IF jsonb_array_length(COALESCE(v_row.state->'practice_questions', '[]'::jsonb)) = 0 THEN
    RETURN jsonb_build_object('available', false, 'message', 'ครูยังไม่ได้เลือกคลังฝึก');
  END IF;

  v_progress := COALESCE(v_row.state->'practice_progress'->>v_student_id::TEXT, '{}')::JSONB;
  v_index := COALESCE((v_progress->>'next_index')::INTEGER, 0);
  IF v_progress->>'current_question_id' IS NULL THEN
    IF v_index >= jsonb_array_length(v_row.state->'practice_questions') THEN
      RETURN jsonb_build_object('available', false, 'finished', true,
        'score', COALESCE((v_progress->>'correct')::INTEGER, 0),
        'answered', COALESCE((v_progress->>'answered')::INTEGER, 0));
    END IF;
    v_question := v_row.state->'practice_questions'->v_index;
    v_progress := jsonb_set(v_progress, '{current_question_id}', v_question->'id', true);
    UPDATE public.active_battle_sessions SET
      state = jsonb_set(state, ARRAY['practice_progress', v_student_id::TEXT], v_progress, true),
      state_version = state_version + 1, updated_at = now()
    WHERE id = p_session_id;
    v_row.state_version := v_row.state_version + 1;
  ELSE
    SELECT q INTO v_question FROM jsonb_array_elements(v_row.state->'practice_questions') q
      WHERE q->>'id' = v_progress->>'current_question_id';
  END IF;
  RETURN jsonb_build_object('available', true,
    'question', v_question - 'answer' - 'explanation',
    'score', COALESCE((v_progress->>'correct')::INTEGER, 0),
    'answered', COALESCE((v_progress->>'answered')::INTEGER, 0),
    'state_version', v_row.state_version);
END;
$$;

CREATE OR REPLACE FUNCTION public.active_battle_submit_practice_answer(
  p_session_id UUID, p_answer JSONB
) RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_student_id INTEGER;
  v_row public.active_battle_sessions%ROWTYPE;
  v_participant JSONB;
  v_progress JSONB;
  v_question JSONB;
  v_correct BOOLEAN;
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'กรุณาเข้าสู่ระบบ'; END IF;
  SELECT s.id INTO v_student_id FROM public.students s WHERE s.profile_id = v_uid;
  SELECT * INTO v_row FROM public.active_battle_sessions WHERE id = p_session_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'ไม่พบห้องแข่งขัน'; END IF;
  SELECT p INTO v_participant FROM jsonb_array_elements(v_row.state->'participants') p
    WHERE EXISTS (SELECT 1 FROM jsonb_array_elements_text(p->'student_ids') sid WHERE sid::INTEGER = v_student_id);
  IF v_participant IS NULL OR v_participant->>'eliminated' <> 'true' THEN
    RAISE EXCEPTION 'Practice Zone เปิดให้ผู้ที่ตกรอบแล้วเท่านั้น';
  END IF;
  v_progress := COALESCE(v_row.state->'practice_progress'->>v_student_id::TEXT, '{}')::JSONB;
  IF v_progress->>'current_question_id' IS NULL THEN RAISE EXCEPTION 'ยังไม่มีคำถามฝึกที่เปิดอยู่'; END IF;
  SELECT q INTO v_question FROM jsonb_array_elements(v_row.state->'practice_questions') q
    WHERE q->>'id' = v_progress->>'current_question_id';
  IF v_question IS NULL THEN RAISE EXCEPTION 'ไม่พบคำถามฝึก'; END IF;
  v_correct := btrim(COALESCE(p_answer#>>'{}','')) = btrim(COALESCE(v_question->>'answer',''));
  v_progress := jsonb_set(v_progress, '{next_index}', to_jsonb(COALESCE((v_progress->>'next_index')::INTEGER,0)+1), true);
  v_progress := jsonb_set(v_progress, '{answered}', to_jsonb(COALESCE((v_progress->>'answered')::INTEGER,0)+1), true);
  v_progress := jsonb_set(v_progress, '{correct}', to_jsonb(COALESCE((v_progress->>'correct')::INTEGER,0)+CASE WHEN v_correct THEN 1 ELSE 0 END), true);
  v_progress := v_progress - 'current_question_id';
  UPDATE public.active_battle_sessions SET
    state = jsonb_set(state, ARRAY['practice_progress', v_student_id::TEXT], v_progress, true),
    state_version = state_version + 1, updated_at = now()
  WHERE id = p_session_id;
  v_row.state_version := v_row.state_version + 1;
  RETURN jsonb_build_object('correct', v_correct, 'answer', v_question->'answer',
    'explanation', v_question->'explanation',
    'score', COALESCE((v_progress->>'correct')::INTEGER,0),
    'answered', COALESCE((v_progress->>'answered')::INTEGER,0),
    'state_version', v_row.state_version);
END;
$$;

CREATE OR REPLACE FUNCTION public.active_battle_rename_team(
  p_session_id UUID, p_participant_id UUID, p_team_name TEXT
) RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_student_id INTEGER;
  v_row public.active_battle_sessions%ROWTYPE;
  v_participant JSONB;
BEGIN
  IF v_uid IS NULL OR length(btrim(COALESCE(p_team_name,''))) NOT BETWEEN 2 AND 32 THEN
    RAISE EXCEPTION 'ชื่อทีมต้องมี 2 ถึง 32 ตัวอักษร';
  END IF;
  SELECT s.id INTO v_student_id FROM public.students s WHERE s.profile_id = v_uid;
  SELECT * INTO v_row FROM public.active_battle_sessions WHERE id = p_session_id FOR UPDATE;
  IF NOT FOUND OR v_row.status <> 'lobby' THEN RAISE EXCEPTION 'การแข่งขันไม่ได้อยู่ในช่วงรอเริ่ม'; END IF;
  SELECT p INTO v_participant FROM jsonb_array_elements(v_row.state->'participants') p
    WHERE p->>'id' = p_participant_id::TEXT AND p->>'kind' = 'team'
      AND EXISTS (SELECT 1 FROM jsonb_array_elements_text(p->'student_ids') sid WHERE sid::INTEGER = v_student_id);
  IF v_participant IS NULL THEN RAISE EXCEPTION 'คุณไม่มีสิทธิ์ตั้งชื่อทีมนี้'; END IF;
  UPDATE public.active_battle_sessions SET
    state = jsonb_set(state, ARRAY['participants'], (
      SELECT jsonb_agg(CASE WHEN p->>'id' = p_participant_id::TEXT
        THEN jsonb_set(jsonb_set(p, '{team_name}', to_jsonb(btrim(p_team_name)), true), '{display_name}', to_jsonb(btrim(p_team_name)), true)
        ELSE p END ORDER BY ordinality)
      FROM jsonb_array_elements(state->'participants') WITH ORDINALITY x(p, ordinality)
    ), true), state_version = state_version + 1, updated_at = now()
  WHERE id = p_session_id;
END;
$$;

CREATE OR REPLACE FUNCTION public.active_battle_claim_representative(
  p_session_id UUID, p_participant_id UUID, p_device_token UUID
) RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_student_id INTEGER;
  v_row public.active_battle_sessions%ROWTYPE;
  v_participant JSONB;
BEGIN
  IF v_uid IS NULL OR p_device_token IS NULL THEN RAISE EXCEPTION 'กรุณาเข้าสู่ระบบจากอุปกรณ์นี้'; END IF;
  SELECT s.id INTO v_student_id FROM public.students s WHERE s.profile_id = v_uid;
  SELECT * INTO v_row FROM public.active_battle_sessions WHERE id = p_session_id FOR UPDATE;
  IF NOT FOUND OR v_row.status <> 'lobby' OR v_row.state->>'mode' <> 'team'
     OR v_row.state->>'input_mode' <> 'student_devices' THEN
    RAISE EXCEPTION 'การแข่งขันนี้ไม่รับการเลือกตัวแทนจากมือถือ';
  END IF;
  SELECT p INTO v_participant FROM jsonb_array_elements(v_row.state->'participants') p
    WHERE p->>'id' = p_participant_id::TEXT AND p->>'kind' = 'team'
      AND EXISTS (SELECT 1 FROM jsonb_array_elements_text(p->'student_ids') sid WHERE sid::INTEGER = v_student_id);
  IF v_participant IS NULL THEN RAISE EXCEPTION 'คุณไม่ได้อยู่ในทีมนี้'; END IF;
  IF v_participant->>'representative_student_id' IS NOT NULL
     AND (v_participant->>'representative_student_id')::INTEGER <> v_student_id THEN
    RAISE EXCEPTION 'ทีมนี้เลือกตัวแทนไปแล้ว';
  END IF;
  IF v_participant->>'device_token' IS NOT NULL
     AND v_participant->>'device_token' <> p_device_token::TEXT THEN
    RAISE EXCEPTION 'ตัวแทนทีมนี้กำลังใช้อุปกรณ์อื่นอยู่';
  END IF;
  UPDATE public.active_battle_sessions SET
    state = jsonb_set(state, ARRAY['participants'], (
      SELECT jsonb_agg(CASE WHEN p->>'id' = p_participant_id::TEXT
        THEN jsonb_set(jsonb_set(jsonb_set(p, '{representative_student_id}', to_jsonb(v_student_id), true), '{device_token}', to_jsonb(p_device_token), true), '{ready}', 'true'::jsonb, true)
        ELSE p END ORDER BY ordinality)
      FROM jsonb_array_elements(state->'participants') WITH ORDINALITY x(p, ordinality)
    ), true), state_version = state_version + 1, updated_at = now()
  WHERE id = p_session_id;
END;
$$;

CREATE OR REPLACE FUNCTION public.active_battle_set_ready(
  p_session_id UUID, p_participant_id UUID, p_ready BOOLEAN, p_device_token UUID DEFAULT NULL
) RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_student_id INTEGER;
  v_row public.active_battle_sessions%ROWTYPE;
  v_participant JSONB;
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'กรุณาเข้าสู่ระบบ'; END IF;
  SELECT s.id INTO v_student_id FROM public.students s WHERE s.profile_id = v_uid;
  SELECT * INTO v_row FROM public.active_battle_sessions WHERE id = p_session_id FOR UPDATE;
  IF NOT FOUND OR v_row.status <> 'lobby' THEN RAISE EXCEPTION 'การแข่งขันไม่ได้อยู่ในช่วงรอเริ่ม'; END IF;
  SELECT p INTO v_participant FROM jsonb_array_elements(v_row.state->'participants') p
    WHERE p->>'id' = p_participant_id::TEXT
      AND (p->>'kind' = 'individual' AND (p->'student_ids'->>0)::INTEGER = v_student_id
        OR p->>'kind' = 'team' AND (p->>'representative_student_id')::INTEGER = v_student_id);
  IF v_participant IS NULL THEN RAISE EXCEPTION 'คุณไม่มีสิทธิ์ยืนยันความพร้อมนี้'; END IF;
  IF v_participant->>'kind' = 'individual' AND v_participant->>'device_token' IS NOT NULL
     AND v_participant->>'device_token' <> COALESCE(p_device_token::TEXT, '') THEN
    RAISE EXCEPTION 'บัญชีนี้กำลังใช้อุปกรณ์อื่นอยู่';
  END IF;
  UPDATE public.active_battle_sessions SET
    state = jsonb_set(state, ARRAY['participants'], (
      SELECT jsonb_agg(CASE WHEN p->>'id' = p_participant_id::TEXT
        THEN jsonb_set(jsonb_set(p, '{ready}', to_jsonb(COALESCE(p_ready,false)), true), '{device_token}', COALESCE(to_jsonb(p_device_token),p->'device_token'), true)
        ELSE p END ORDER BY ordinality)
      FROM jsonb_array_elements(state->'participants') WITH ORDINALITY x(p, ordinality)
    ), true), state_version = state_version + 1, updated_at = now()
  WHERE id = p_session_id;
END;
$$;

REVOKE ALL ON FUNCTION public.active_battle_create_session(INTEGER,UUID[],TEXT,TEXT,JSONB,JSONB,UUID[]) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.active_battle_get_state(UUID) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.active_battle_list_for_student() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.active_battle_set_display_name(UUID,UUID,TEXT) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.active_battle_get_bank_questions(UUID) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.active_battle_import_questions_json(UUID,JSONB) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.active_battle_get_practice_question(UUID) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.active_battle_submit_practice_answer(UUID,JSONB) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.active_battle_rename_team(UUID,UUID,TEXT) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.active_battle_claim_representative(UUID,UUID,UUID) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.active_battle_set_ready(UUID,UUID,BOOLEAN,UUID) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.active_battle_supporter_tier(INTEGER) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.active_battle_get_usage() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.active_battle_start(UUID) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.active_battle_progress(UUID) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.active_battle_submit_answer(UUID,UUID,JSONB,UUID) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.active_battle_submit_teacher_tablet_answer(UUID,UUID,JSONB,UUID) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.active_battle_answer_is_correct(JSONB,JSONB) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.active_battle_build_round(JSONB) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.active_battle_close_qualification(JSONB) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.active_battle_close_match(JSONB,INTEGER) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.active_battle_create_session(INTEGER,UUID[],TEXT,TEXT,JSONB,JSONB,UUID[]) TO authenticated;
GRANT EXECUTE ON FUNCTION public.active_battle_get_state(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.active_battle_list_for_student() TO authenticated;
GRANT EXECUTE ON FUNCTION public.active_battle_set_display_name(UUID,UUID,TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION public.active_battle_get_bank_questions(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.active_battle_import_questions_json(UUID,JSONB) TO authenticated;
GRANT EXECUTE ON FUNCTION public.active_battle_get_practice_question(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.active_battle_submit_practice_answer(UUID,JSONB) TO authenticated;
GRANT EXECUTE ON FUNCTION public.active_battle_rename_team(UUID,UUID,TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION public.active_battle_claim_representative(UUID,UUID,UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.active_battle_set_ready(UUID,UUID,BOOLEAN,UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.active_battle_get_usage() TO authenticated;
GRANT EXECUTE ON FUNCTION public.active_battle_start(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.active_battle_progress(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.active_battle_submit_answer(UUID,UUID,JSONB,UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.active_battle_submit_teacher_tablet_answer(UUID,UUID,JSONB,UUID) TO authenticated;

-- Remove abandoned and completed session state automatically. Usage counters
-- contain no match results and remain so monthly entitlements can be enforced.
DO $active_battle_cleanup$
DECLARE
  v_job_id BIGINT;
BEGIN
  FOR v_job_id IN
    SELECT jobid FROM cron.job WHERE jobname = 'cleanup-active-battle-ephemeral-sessions'
  LOOP
    PERFORM cron.unschedule(v_job_id);
  END LOOP;
  PERFORM cron.schedule(
    'cleanup-active-battle-ephemeral-sessions',
    '*/10 * * * *',
    $command$ DELETE FROM public.active_battle_sessions WHERE expires_at <= now(); $command$
  );
END;
$active_battle_cleanup$;
