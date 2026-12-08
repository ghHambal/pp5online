-- Practice answers use the same answer rules as qualification and Battle.
-- Numeric questions support answer specs such as {"value": 12.5, "tolerance": 0.1}.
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
  v_correct := public.active_battle_answer_is_correct(v_question, p_answer);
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

-- Only authenticated members of this session may join its private refresh topic.
CREATE OR REPLACE FUNCTION public.active_battle_realtime_can_read(p_topic TEXT)
RETURNS BOOLEAN
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_session_id UUID;
  v_state JSONB;
  v_student_id INTEGER;
BEGIN
  IF v_uid IS NULL OR p_topic !~ '^active-battle:[0-9a-fA-F-]{36}$' THEN RETURN false; END IF;
  BEGIN
    v_session_id := split_part(p_topic, ':', 2)::UUID;
  EXCEPTION WHEN OTHERS THEN
    RETURN false;
  END;
  SELECT b.state INTO v_state FROM public.active_battle_sessions b WHERE b.id = v_session_id;
  IF NOT FOUND THEN RETURN false; END IF;
  IF EXISTS (SELECT 1 FROM public.teachers t WHERE t.profile_id = v_uid AND t.id = (
      SELECT b.teacher_id FROM public.active_battle_sessions b WHERE b.id = v_session_id
    )) OR public.get_user_role() = 'admin' THEN
    RETURN true;
  END IF;
  SELECT s.id INTO v_student_id FROM public.students s WHERE s.profile_id = v_uid;
  IF v_student_id IS NULL THEN RETURN false; END IF;
  RETURN EXISTS (
    SELECT 1 FROM jsonb_array_elements(COALESCE(v_state->'participants','[]'::JSONB)) p,
      jsonb_array_elements_text(COALESCE(p->'student_ids','[]'::JSONB)) sid
    WHERE sid::INTEGER = v_student_id
  );
END;
$$;

REVOKE ALL ON FUNCTION public.active_battle_realtime_can_read(TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.active_battle_realtime_can_read(TEXT) TO authenticated;

DROP POLICY IF EXISTS active_battle_private_refresh_read ON realtime.messages;
CREATE POLICY active_battle_private_refresh_read
ON realtime.messages
FOR SELECT
TO authenticated
USING (
  extension = 'broadcast'
  AND public.active_battle_realtime_can_read((SELECT realtime.topic()))
);

CREATE OR REPLACE FUNCTION public.active_battle_broadcast_refresh()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  PERFORM realtime.send(
    jsonb_build_object('refresh', true),
    'active_battle_refresh',
    'active-battle:' || NEW.id::TEXT,
    true
  );
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS active_battle_broadcast_refresh ON public.active_battle_sessions;
CREATE TRIGGER active_battle_broadcast_refresh
AFTER UPDATE OF state, state_version ON public.active_battle_sessions
FOR EACH ROW
WHEN (OLD.state IS DISTINCT FROM NEW.state OR OLD.state_version IS DISTINCT FROM NEW.state_version)
EXECUTE FUNCTION public.active_battle_broadcast_refresh();

-- Lock the lobby roster at start. Individual play requires the student's
-- explicit ready/device claim; team phone play requires a selected rep/device.
-- Teacher-tablet team play uses the teacher's already randomized team roster.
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
  v_eligible JSONB;
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'กรุณาเข้าสู่ระบบ'; END IF;
  SELECT * INTO v_row FROM public.active_battle_sessions WHERE id = p_session_id FOR UPDATE;
  IF NOT FOUND OR v_row.status <> 'lobby' THEN RAISE EXCEPTION 'การแข่งขันไม่อยู่ในสถานะรอเริ่ม'; END IF;
  IF NOT EXISTS (
    SELECT 1 FROM public.teachers t WHERE t.id = v_row.teacher_id AND t.profile_id = v_uid
  ) AND public.get_user_role() <> 'admin' THEN
    RAISE EXCEPTION 'เฉพาะครูผู้จัดการแข่งขันเท่านั้นที่เริ่มได้';
  END IF;
  IF v_row.state->>'mode' = 'individual' AND v_row.state->>'input_mode' = 'teacher_tablet' THEN
    RAISE EXCEPTION 'การแข่งขันเดี่ยวต้องใช้บัญชีนักเรียนบนอุปกรณ์ของตนเอง';
  END IF;

  v_state := v_row.state;
  SELECT COALESCE(jsonb_agg(p ORDER BY ordinality), '[]'::JSONB)
    INTO v_eligible
  FROM jsonb_array_elements(v_state->'participants') WITH ORDINALITY x(p, ordinality)
  WHERE CASE
    WHEN v_state->>'mode' = 'individual'
      THEN COALESCE((p->>'ready')::BOOLEAN, false) AND p->>'device_token' IS NOT NULL
    WHEN v_state->>'input_mode' = 'student_devices'
      THEN p->>'representative_student_id' IS NOT NULL AND p->>'device_token' IS NOT NULL
    ELSE true
  END;
  v_count := jsonb_array_length(v_eligible);
  IF v_count < 2 THEN
    RAISE EXCEPTION 'ต้องมีผู้แข่งขันหรือทีมที่พร้อมอย่างน้อย 2 ราย';
  END IF;
  v_state := jsonb_set(v_state, '{participants}', v_eligible, true);
  WHILE (v_target * 2) <= v_count LOOP v_target := v_target * 2; END LOOP;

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

  IF COALESCE((v_state->'settings'->>'qualification_enabled')::BOOLEAN, true)
     AND v_count <> v_target THEN
    SELECT q INTO v_question FROM jsonb_array_elements(v_state->'questions') q ORDER BY random() LIMIT 1;
    IF v_question IS NULL THEN RAISE EXCEPTION 'ไม่มีคำถามสำหรับรอบคัดเลือก'; END IF;
    SELECT jsonb_agg(p->'id' ORDER BY COALESCE(NULLIF(p->>'seat_no','')::INTEGER, ordinality::INTEGER))
      INTO v_candidate_ids
    FROM jsonb_array_elements(v_state->'participants') WITH ORDINALITY x(p, ordinality);
    v_status := 'qualifying';
    v_state := jsonb_set(v_state, '{current_question}', v_question, true);
    v_state := jsonb_set(v_state, '{question_cursor}', '1'::JSONB, true);
    v_state := jsonb_set(v_state, '{qualification}', jsonb_build_object(
      'target', v_target, 'candidate_ids', v_candidate_ids,
      'qualified_ids', '[]'::JSONB, 'submissions', '{}'::JSONB,
      'opened_at', now(),
      'deadline_at', now() + make_interval(secs => COALESCE((v_state->'settings'->>'qualification_seconds')::INTEGER, 300)),
      'tie_break', false, 'used_question_ids', jsonb_build_array(v_question->'id')
    ), true);
    v_state := jsonb_set(v_state, '{status}', to_jsonb(v_status), true);
    v_state := jsonb_set(v_state, '{phase}', to_jsonb(v_status), true);
  ELSE
    v_status := 'battle';
    SELECT COALESCE(jsonb_agg(jsonb_set(p, '{qualified}', 'true'::JSONB, true) ORDER BY ordinality), '[]'::JSONB)
      INTO v_candidate_ids
    FROM jsonb_array_elements(v_state->'participants') WITH ORDINALITY x(p, ordinality);
    v_state := jsonb_set(v_state, '{participants}', v_candidate_ids, true);
    v_state := jsonb_set(v_state, '{phase}', '"battle"'::JSONB, true);
    v_state := public.active_battle_build_round(v_state);
    v_status := v_state->>'status';
  END IF;
  UPDATE public.active_battle_sessions
    SET status = v_status, state = v_state,
        state_version = state_version + 1, updated_at = now()
    WHERE id = p_session_id;
  RETURN jsonb_build_object('status', v_status, 'participant_count', v_count, 'bracket_size', v_target);
END;
$$;

CREATE OR REPLACE FUNCTION public.active_battle_teacher_control(
  p_session_id UUID,
  p_action TEXT,
  p_match_id UUID DEFAULT NULL,
  p_seconds INTEGER DEFAULT NULL,
  p_reason TEXT DEFAULT NULL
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
  v_matches JSONB;
  v_question JSONB;
  v_used JSONB;
  v_idx INTEGER;
  v_elapsed INTERVAL;
  v_from_status TEXT;
  v_event JSONB;
  v_events JSONB;
  v_count INTEGER;
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'กรุณาเข้าสู่ระบบ'; END IF;
  SELECT * INTO v_row FROM public.active_battle_sessions WHERE id = p_session_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'ไม่พบการแข่งขัน'; END IF;
  IF NOT EXISTS (SELECT 1 FROM public.teachers t WHERE t.id = v_row.teacher_id AND t.profile_id = v_uid)
     AND public.get_user_role() <> 'admin' THEN
    RAISE EXCEPTION 'เฉพาะครูผู้จัดการแข่งขันเท่านั้นที่ควบคุมได้';
  END IF;
  v_state := v_row.state;
  v_event := jsonb_build_object('action', p_action, 'at', now());

  IF p_action = 'pause' THEN
    IF v_row.status NOT IN ('qualifying','battle') THEN RAISE EXCEPTION 'สถานะนี้พักการแข่งขันไม่ได้'; END IF;
    v_state := jsonb_set(v_state, '{paused_from_status}', to_jsonb(v_row.status), true);
    v_state := jsonb_set(v_state, '{paused_at}', to_jsonb(now()), true);
    v_state := jsonb_set(v_state, '{status}', '"paused"'::JSONB, true);
    v_state := jsonb_set(v_state, '{phase}', '"paused"'::JSONB, true);
    v_state := jsonb_set(v_state, '{pause_reason}', '"teacher_paused"'::JSONB, true);
  ELSIF p_action = 'resume' THEN
    IF v_row.status <> 'paused' OR v_state->>'pause_reason' <> 'teacher_paused'
       OR v_state->>'paused_from_status' NOT IN ('qualifying','battle') THEN
      RAISE EXCEPTION 'การแข่งขันนี้ไม่ได้ถูกครูพักไว้';
    END IF;
    v_from_status := v_state->>'paused_from_status';
    v_elapsed := GREATEST(interval '0', now() - (v_state->>'paused_at')::TIMESTAMPTZ);
    IF v_from_status = 'qualifying' THEN
      v_state := jsonb_set(v_state, '{qualification,opened_at}',
        to_jsonb(((v_state->'qualification'->>'opened_at')::TIMESTAMPTZ + v_elapsed)), true);
      v_state := jsonb_set(v_state, '{qualification,deadline_at}',
        to_jsonb(((v_state->'qualification'->>'deadline_at')::TIMESTAMPTZ + v_elapsed)), true);
    ELSE
      SELECT COALESCE(jsonb_agg(CASE WHEN m->>'status' = 'open' THEN
        jsonb_set(jsonb_set(m, '{opened_at}', to_jsonb((m->>'opened_at')::TIMESTAMPTZ + v_elapsed), true),
          '{deadline_at}', to_jsonb((m->>'deadline_at')::TIMESTAMPTZ + v_elapsed), true)
      ELSE m END ORDER BY ordinality), '[]'::JSONB)
        INTO v_matches
      FROM jsonb_array_elements(v_state->'matches') WITH ORDINALITY x(m, ordinality);
      v_state := jsonb_set(v_state, '{matches}', v_matches, true);
    END IF;
    v_state := jsonb_set(v_state, '{status}', to_jsonb(v_from_status), true);
    v_state := jsonb_set(v_state, '{phase}', to_jsonb(v_from_status), true);
    v_state := v_state - 'paused_from_status' - 'paused_at' - 'pause_reason';
  ELSIF p_action = 'extend' THEN
    IF v_row.status NOT IN ('qualifying','battle') THEN RAISE EXCEPTION 'สถานะนี้ขยายเวลาไม่ได้'; END IF;
    IF p_seconds IS NULL OR p_seconds NOT BETWEEN 1 AND 300 THEN RAISE EXCEPTION 'ระยะเวลาที่เพิ่มได้ต้องอยู่ระหว่าง 1 ถึง 300 วินาที'; END IF;
    IF v_row.status = 'qualifying' THEN
      v_state := jsonb_set(v_state, '{qualification,deadline_at}',
        to_jsonb((v_state->'qualification'->>'deadline_at')::TIMESTAMPTZ + make_interval(secs => p_seconds)), true);
    ELSE
      SELECT COALESCE(jsonb_agg(CASE WHEN m->>'status' = 'open' AND (p_match_id IS NULL OR m->>'id' = p_match_id::TEXT)
        THEN jsonb_set(m, '{deadline_at}', to_jsonb((m->>'deadline_at')::TIMESTAMPTZ + make_interval(secs => p_seconds)), true)
        ELSE m END ORDER BY ordinality), '[]'::JSONB),
        count(*) FILTER (WHERE m->>'status' = 'open' AND (p_match_id IS NULL OR m->>'id' = p_match_id::TEXT))::INTEGER
        INTO v_matches, v_count
      FROM jsonb_array_elements(v_state->'matches') WITH ORDINALITY x(m, ordinality);
      IF COALESCE(v_count,0) = 0 THEN RAISE EXCEPTION 'ไม่พบคู่ที่เปิดรับคำตอบ'; END IF;
      v_state := jsonb_set(v_state, '{matches}', v_matches, true);
    END IF;
    v_event := v_event || jsonb_build_object('seconds', p_seconds, 'match_id', p_match_id);
  ELSIF p_action = 'cancel_question' THEN
    IF v_row.status NOT IN ('qualifying','battle') THEN RAISE EXCEPTION 'สถานะนี้ยกเลิกข้อไม่ได้'; END IF;
    IF v_row.status = 'qualifying' THEN
      v_used := COALESCE(v_state->'qualification'->'used_question_ids','[]'::JSONB);
      SELECT q INTO v_question FROM jsonb_array_elements(v_state->'questions') q
        WHERE NOT (v_used @> jsonb_build_array(q->'id')) ORDER BY random() LIMIT 1;
      IF v_question IS NULL THEN RAISE EXCEPTION 'ไม่มีข้อสำรองที่ยังไม่เคยใช้'; END IF;
      v_used := v_used || jsonb_build_array(v_question->'id');
      v_state := jsonb_set(v_state, '{qualification,used_question_ids}', v_used, true);
      v_state := jsonb_set(v_state, '{qualification,submissions}', '{}'::JSONB, true);
      v_state := jsonb_set(v_state, '{qualification,opened_at}', to_jsonb(now()), true);
      v_state := jsonb_set(v_state, '{qualification,deadline_at}', to_jsonb(now() + make_interval(secs => COALESCE((v_state->'settings'->>'qualification_seconds')::INTEGER,300))), true);
      v_state := jsonb_set(v_state, '{current_question}', v_question, true);
    ELSE
      SELECT ordinality::INTEGER - 1, m INTO v_idx, v_match
      FROM jsonb_array_elements(v_state->'matches') WITH ORDINALITY x(m, ordinality)
      WHERE m->>'status' = 'open' AND (p_match_id IS NULL OR m->>'id' = p_match_id::TEXT)
      ORDER BY ordinality LIMIT 1;
      IF v_match IS NULL THEN RAISE EXCEPTION 'ไม่พบคู่ที่เปิดรับคำตอบ'; END IF;
      v_used := COALESCE(v_match->'used_question_ids','[]'::JSONB);
      SELECT q INTO v_question FROM jsonb_array_elements(v_state->'questions') q
        WHERE NOT (v_used @> jsonb_build_array(q->'id')) ORDER BY random() LIMIT 1;
      IF v_question IS NULL THEN RAISE EXCEPTION 'คู่นี้ไม่มีข้อสำรองที่ยังไม่เคยใช้'; END IF;
      v_match := jsonb_set(v_match, '{used_question_ids}', v_used || jsonb_build_array(v_question->'id'), true);
      v_match := jsonb_set(v_match, '{question}', v_question, true);
      v_match := jsonb_set(v_match, '{submissions}', '{}'::JSONB, true);
      v_match := jsonb_set(v_match, '{question_no}', to_jsonb(COALESCE((v_match->>'question_no')::INTEGER,1)+1), true);
      v_match := jsonb_set(v_match, '{opened_at}', to_jsonb(now()), true);
      v_match := jsonb_set(v_match, '{deadline_at}', to_jsonb(now() + make_interval(secs => COALESCE((v_state->'settings'->>'question_seconds')::INTEGER,15))), true);
      v_state := jsonb_set(v_state, ARRAY['matches',v_idx::TEXT], v_match, true);
      v_event := v_event || jsonb_build_object('match_id', v_match->'id');
    END IF;
    v_event := v_event || jsonb_build_object('reason', NULLIF(left(btrim(COALESCE(p_reason,'')),200),''));
  ELSE
    RAISE EXCEPTION 'ไม่รู้จักคำสั่งควบคุมการแข่งขัน';
  END IF;

  v_events := COALESCE(v_state->'events','[]'::JSONB) || jsonb_build_array(v_event);
  IF jsonb_array_length(v_events) > 100 THEN
    SELECT COALESCE(jsonb_agg(value ORDER BY ordinality),'[]'::JSONB) INTO v_events
      FROM jsonb_array_elements(v_events) WITH ORDINALITY x(value,ordinality)
      WHERE ordinality > jsonb_array_length(v_events) - 100;
  END IF;
  v_state := jsonb_set(v_state, '{events}', v_events, true);
  UPDATE public.active_battle_sessions
    SET status = v_state->>'status', state = v_state,
        state_version = state_version + 1, updated_at = now()
    WHERE id = p_session_id;
  RETURN jsonb_build_object('status',v_state->>'status','action',p_action,'state_version',v_row.state_version+1);
END;
$$;

REVOKE ALL ON FUNCTION public.active_battle_teacher_control(UUID,TEXT,UUID,INTEGER,TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.active_battle_teacher_control(UUID,TEXT,UUID,INTEGER,TEXT) TO authenticated;
