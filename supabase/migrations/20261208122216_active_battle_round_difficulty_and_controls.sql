-- ACTIVE BATTLE round difficulty, question timing, and teacher recovery controls.
-- Session contents remain ephemeral; this only extends their server-authoritative state machine.

CREATE OR REPLACE FUNCTION public.active_battle_normalize_difficulty(p_difficulty TEXT)
RETURNS TEXT
LANGUAGE SQL
IMMUTABLE
SET search_path = ''
AS $$
  SELECT CASE lower(btrim(COALESCE(p_difficulty, 'normal')))
    WHEN 'easy' THEN 'easy' WHEN 'ง่าย' THEN 'easy'
    WHEN 'normal' THEN 'normal' WHEN 'ปานกลาง' THEN 'normal'
    WHEN 'hard' THEN 'hard' WHEN 'ยาก' THEN 'hard'
    WHEN 'expert' THEN 'expert' WHEN 'legendary' THEN 'legendary'
    ELSE 'normal'
  END
$$;

CREATE OR REPLACE FUNCTION public.active_battle_pick_question(
  p_state JSONB, p_target_difficulty TEXT, p_used_ids JSONB DEFAULT '[]'::JSONB
) RETURNS JSONB
LANGUAGE plpgsql
VOLATILE
SET search_path = ''
AS $$
DECLARE
  v_target TEXT := public.active_battle_normalize_difficulty(p_target_difficulty);
  v_question JSONB;
  v_question_difficulty TEXT;
BEGIN
  SELECT q INTO v_question
  FROM jsonb_array_elements(COALESCE(p_state->'questions','[]'::JSONB)) q
  WHERE NOT (COALESCE(p_used_ids,'[]'::JSONB) @> jsonb_build_array(q->'id'))
  ORDER BY
    abs(
      (CASE public.active_battle_normalize_difficulty(q->>'difficulty')
        WHEN 'easy' THEN 1 WHEN 'normal' THEN 2 WHEN 'hard' THEN 3 WHEN 'expert' THEN 4 ELSE 5 END)
      -
      (CASE v_target WHEN 'easy' THEN 1 WHEN 'normal' THEN 2 WHEN 'hard' THEN 3 WHEN 'expert' THEN 4 ELSE 5 END)
    ),
    random()
  LIMIT 1;
  IF v_question IS NULL THEN RETURN NULL; END IF;
  v_question_difficulty := public.active_battle_normalize_difficulty(v_question->>'difficulty');
  RETURN jsonb_build_object(
    'question', v_question,
    'fallback', v_question_difficulty <> v_target,
    'requested_difficulty', v_target,
    'actual_difficulty', v_question_difficulty
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.active_battle_set_round_difficulties(
  p_session_id UUID, p_difficulties TEXT[]
) RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_row public.active_battle_sessions%ROWTYPE;
  v_difficulties JSONB;
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'กรุณาเข้าสู่ระบบ'; END IF;
  IF COALESCE(cardinality(p_difficulties),0) NOT BETWEEN 1 AND 8
     OR EXISTS (SELECT 1 FROM unnest(p_difficulties) d WHERE d IS NULL OR d NOT IN ('easy','normal','hard','expert','legendary')) THEN
    RAISE EXCEPTION 'กำหนดระดับความยากได้ 1 ถึง 8 รอบ';
  END IF;
  SELECT * INTO v_row FROM public.active_battle_sessions WHERE id = p_session_id FOR UPDATE;
  IF NOT FOUND OR v_row.status <> 'lobby' THEN RAISE EXCEPTION 'ตั้งค่าความยากได้ก่อนเริ่มการแข่งขันเท่านั้น'; END IF;
  IF NOT EXISTS (SELECT 1 FROM public.teachers t WHERE t.id = v_row.teacher_id AND t.profile_id = v_uid)
     AND public.get_user_role() <> 'admin' THEN RAISE EXCEPTION 'เฉพาะครูผู้จัดเท่านั้นที่ตั้งค่ารอบได้'; END IF;
  SELECT jsonb_agg(to_jsonb(d) ORDER BY ordinality) INTO v_difficulties
  FROM unnest(p_difficulties) WITH ORDINALITY x(d, ordinality);
  UPDATE public.active_battle_sessions
  SET state = jsonb_set(state, '{settings,round_difficulties}', v_difficulties, true),
      state_version = state_version + 1, updated_at = now()
  WHERE id = p_session_id;
END;
$$;

REVOKE ALL ON FUNCTION public.active_battle_normalize_difficulty(TEXT) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.active_battle_pick_question(JSONB,TEXT,JSONB) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.active_battle_set_round_difficulties(UUID,TEXT[]) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.active_battle_set_round_difficulties(UUID,TEXT[]) TO authenticated;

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
  v_round_difficulties JSONB := COALESCE(p_state->'settings'->'round_difficulties', '["easy","normal","hard","expert","legendary"]'::JSONB);
  v_target_difficulty TEXT;
  v_pick JSONB;
  v_out JSONB := p_state;
BEGIN
  v_target_difficulty := COALESCE(
    NULLIF(v_round_difficulties->>(v_round - 1), ''),
    NULLIF(v_round_difficulties->>(jsonb_array_length(v_round_difficulties) - 1), ''),
    'legendary'
  );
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

  FOR v_i IN 1..(v_n / 2) LOOP
    IF v_seeding = 'strong_vs_strong' THEN
      v_a := v_ids[(v_i * 2) - 1]; v_b := v_ids[v_i * 2];
    ELSE
      v_a := v_ids[v_i]; v_b := v_ids[v_n - v_i + 1];
    END IF;
    v_pick := public.active_battle_pick_question(p_state, v_target_difficulty, '[]'::JSONB);
    v_question := v_pick->'question';
    IF v_question IS NULL THEN
      RETURN jsonb_set(jsonb_set(v_out, '{status}', '"paused"'::JSONB, true), '{pause_reason}', '"question_pool_empty"'::JSONB, true);
    END IF;
    v_deadline := now() + make_interval(secs => COALESCE(NULLIF((v_question->>'time_limit_seconds')::INTEGER, 0), v_seconds));
    v_match := jsonb_build_object(
      'id', gen_random_uuid(), 'participant_ids', jsonb_build_array(v_a, v_b),
      'scores', jsonb_build_object(v_a::TEXT, 0, v_b::TEXT, 0),
      'question', v_question, 'question_no', 1,
      'used_question_ids', jsonb_build_array(v_question->'id'),
      'opened_at', now(), 'deadline_at', v_deadline,
      'submissions', '{}'::JSONB, 'status', 'open', 'winner_id', NULL,
      'points_to_win', v_points, 'round_difficulty', v_target_difficulty,
      'question_fallback', COALESCE((v_pick->>'fallback')::BOOLEAN, false)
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
  v_pick JSONB;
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

  v_pick := public.active_battle_pick_question(v_state, COALESCE(v_match->>'round_difficulty', 'normal'), v_used);
  v_question := v_pick->'question';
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
  v_deadline := now() + make_interval(secs => COALESCE(NULLIF((v_question->>'time_limit_seconds')::INTEGER, 0), (v_state->'settings'->>'question_seconds')::INTEGER, 15));
  v_match := jsonb_set(v_match, '{scores}', v_scores, true);
  v_match := jsonb_set(v_match, '{history}', v_history, true);
  v_match := jsonb_set(v_match, '{used_question_ids}', v_used, true);
  v_match := jsonb_set(v_match, '{question}', v_question, true);
  v_match := jsonb_set(v_match, '{question_fallback}', to_jsonb(COALESCE((v_pick->>'fallback')::BOOLEAN, false)), true);
  v_match := jsonb_set(v_match, '{question_no}', to_jsonb(COALESCE((v_match->>'question_no')::INTEGER,1)+1), true);
  v_match := jsonb_set(v_match, '{opened_at}', to_jsonb(now()), true);
  v_match := jsonb_set(v_match, '{deadline_at}', to_jsonb(v_deadline), true);
  v_match := jsonb_set(v_match, '{submissions}', '{}'::JSONB, true);
  v_match := jsonb_set(v_match, '{result}', v_result, true);
  RETURN jsonb_set(v_state, ARRAY['matches', p_match_index::TEXT], v_match, true);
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
  v_pick JSONB;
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
  v_event := jsonb_build_object('action', p_action, 'at', now(), 'actor_teacher_id', v_row.teacher_id);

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
      v_pick := public.active_battle_pick_question(v_state, COALESCE(v_match->>'round_difficulty', 'normal'), v_used);
      v_question := v_pick->'question';
      IF v_question IS NULL THEN RAISE EXCEPTION 'คู่นี้ไม่มีข้อสำรองที่ยังไม่เคยใช้'; END IF;
      v_match := jsonb_set(v_match, '{used_question_ids}', v_used || jsonb_build_array(v_question->'id'), true);
      v_match := jsonb_set(v_match, '{question}', v_question, true);
      v_match := jsonb_set(v_match, '{question_fallback}', to_jsonb(COALESCE((v_pick->>'fallback')::BOOLEAN, false)), true);
      v_match := jsonb_set(v_match, '{submissions}', '{}'::JSONB, true);
      v_match := jsonb_set(v_match, '{question_no}', to_jsonb(COALESCE((v_match->>'question_no')::INTEGER,1)+1), true);
      v_match := jsonb_set(v_match, '{opened_at}', to_jsonb(now()), true);
      v_match := jsonb_set(v_match, '{deadline_at}', to_jsonb(now() + make_interval(secs => COALESCE(NULLIF((v_question->>'time_limit_seconds')::INTEGER, 0), (v_state->'settings'->>'question_seconds')::INTEGER,15))), true);
      v_state := jsonb_set(v_state, ARRAY['matches',v_idx::TEXT], v_match, true);
      v_event := v_event || jsonb_build_object('match_id', v_match->'id');
    END IF;
    v_event := v_event || jsonb_build_object('reason', NULLIF(left(btrim(COALESCE(p_reason,'')),200),''));
  ELSIF p_action = 'cancel' THEN
    IF v_row.status IN ('completed','cancelled') THEN RAISE EXCEPTION 'การแข่งขันจบหรือถูกยกเลิกแล้ว'; END IF;
    v_state := jsonb_set(v_state, '{status}', '"cancelled"'::JSONB, true);
    v_state := jsonb_set(v_state, '{phase}', '"cancelled"'::JSONB, true);
    v_state := jsonb_set(v_state, '{cancelled_at}', to_jsonb(now()), true);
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
        expires_at = CASE WHEN v_state->>'status' = 'cancelled' THEN now() + interval '4 hours' ELSE expires_at END,
        state_version = state_version + 1, updated_at = now()
    WHERE id = p_session_id;
  RETURN jsonb_build_object('status',v_state->>'status','action',p_action,'state_version',v_row.state_version+1);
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
  -- Completed-round matches contain answer history for teacher review; students do not need it.
  IF v_student_id IS NOT NULL AND v_row.status <> 'completed' THEN v_state := v_state - 'round_history'; END IF;
  IF jsonb_typeof(v_state->'participants') = 'array' THEN
    v_state := jsonb_set(v_state, '{participants}', (
      SELECT COALESCE(jsonb_agg(p - 'device_token' ORDER BY ordinality), '[]'::jsonb)
      FROM jsonb_array_elements(v_state->'participants') WITH ORDINALITY x(p, ordinality)
    ), true);
  END IF;
  IF jsonb_typeof(v_state->'current_question') = 'object' THEN
    v_state := jsonb_set(v_state, '{current_question}', (v_state->'current_question') - 'answer'::TEXT - 'explanation'::TEXT, true);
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
            (m - 'submissions'::TEXT) || jsonb_build_object('question', (m->'question'::TEXT) - 'answer'::TEXT - 'explanation'::TEXT,
              'submission_count', public.active_battle_object_key_count(COALESCE(m->'submissions','{}'::JSONB)),
              'submitted_participant_ids', COALESCE((SELECT jsonb_agg(to_jsonb(e.key)) FROM jsonb_each(COALESCE(m->'submissions','{}'::JSONB)) e), '[]'::JSONB))
            ELSE (m - 'submissions'::TEXT) || jsonb_build_object('question', (m->'question'::TEXT) - 'answer'::TEXT - 'explanation'::TEXT,
                 'my_answer_submitted', COALESCE((m->'submissions') ? v_my_participant_id, false)) END
          ELSE CASE WHEN v_student_id IS NOT NULL AND v_row.status <> 'completed'
            THEN m - 'question'::TEXT - 'history'::TEXT - 'submissions'::TEXT ELSE m END END
      ELSE (m - 'question'::TEXT - 'history'::TEXT - 'submissions'::TEXT)
      END ORDER BY ordinality), '[]'::JSONB)
      INTO v_matches
    FROM jsonb_array_elements(v_row.state->'matches') WITH ORDINALITY x(m, ordinality);
    v_state := jsonb_set(v_state, '{matches}', v_matches, true);
    IF v_my_match IS NOT NULL THEN
      v_my_answer_submitted := COALESCE((v_my_match->'submissions') ? v_my_participant_id, false);
      v_state := jsonb_set(v_state, '{current_question}',
        CASE WHEN v_my_match->>'status' = 'open' THEN (v_my_match->'question'::TEXT) - 'answer'::TEXT - 'explanation'::TEXT
             ELSE CASE WHEN v_student_id IS NOT NULL AND v_row.status <> 'completed' THEN 'null'::JSONB
                  ELSE COALESCE(v_my_match->'question', 'null'::JSONB) END END, true);
      v_state := jsonb_set(v_state, '{my_match}',
        CASE WHEN v_my_match->>'status' = 'open'
          THEN (v_my_match - 'submissions'::TEXT) || jsonb_build_object('question', (v_my_match->'question'::TEXT) - 'answer'::TEXT - 'explanation'::TEXT, 'my_answer_submitted', v_my_answer_submitted)
          ELSE CASE WHEN v_student_id IS NOT NULL AND v_row.status <> 'completed'
            THEN v_my_match - 'question'::TEXT - 'history'::TEXT - 'submissions'::TEXT ELSE v_my_match END END, true);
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
    AND b.status IN ('lobby','qualifying','battle','paused','completed')
    AND EXISTS (
      SELECT 1 FROM jsonb_array_elements_text(p->'student_ids') sid
      WHERE sid::INTEGER = v_student_id
    );
  RETURN v_result;
END;
$$;

-- Let teachers reconnect to their still-live ephemeral sessions after a reload.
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
  v_is_admin := public.get_user_role() = 'admin';
  IF v_teacher_id IS NULL AND NOT v_is_admin THEN RAISE EXCEPTION 'เฉพาะครูผู้สอนเท่านั้นที่ดูห้องแข่งขันได้'; END IF;
  SELECT COALESCE(jsonb_agg(jsonb_build_object(
    'session_id', b.id,
    'class_id', b.class_id,
    'class_name', c.class_name,
    'subject_name', ms.subject_name,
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

REVOKE ALL ON FUNCTION public.active_battle_list_for_teacher() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.active_battle_list_for_teacher() TO authenticated;

-- Bind a submission to the exact question shown in the client. The row lock
-- spans the version check and legacy submit call, so a delayed retry cannot
-- become an answer to the next question after the match advances.
CREATE OR REPLACE FUNCTION public.active_battle_submit_answer(
  p_session_id UUID,
  p_participant_id UUID,
  p_question_id UUID,
  p_answer JSONB,
  p_device_token UUID
) RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_student_id INTEGER;
  v_row public.active_battle_sessions%ROWTYPE;
  v_active_question_id TEXT;
  v_member BOOLEAN := false;
BEGIN
  IF v_uid IS NULL OR p_question_id IS NULL THEN
    RAISE EXCEPTION 'กรุณาโหลดคำถามล่าสุดและเข้าสู่ระบบก่อนตอบ';
  END IF;
  SELECT s.id INTO v_student_id FROM public.students s WHERE s.profile_id = v_uid;
  SELECT * INTO v_row FROM public.active_battle_sessions WHERE id = p_session_id FOR UPDATE;
  IF NOT FOUND OR v_row.status NOT IN ('qualifying','battle') THEN
    RAISE EXCEPTION 'ตอนนี้ไม่มีข้อที่เปิดรับคำตอบ';
  END IF;
  SELECT EXISTS (
    SELECT 1 FROM jsonb_array_elements(v_row.state->'participants') p
    WHERE p->>'id' = p_participant_id::TEXT
      AND EXISTS (SELECT 1 FROM jsonb_array_elements_text(p->'student_ids') sid WHERE sid::INTEGER = v_student_id)
  ) INTO v_member;
  IF NOT v_member THEN RAISE EXCEPTION 'คุณไม่ได้อยู่ในผู้เข้าแข่งขันนี้'; END IF;

  IF v_row.status = 'qualifying' THEN
    v_active_question_id := v_row.state->'current_question'->>'id';
  ELSE
    SELECT m->'question'->>'id' INTO v_active_question_id
    FROM jsonb_array_elements(v_row.state->'matches') m
    WHERE m->>'status' = 'open' AND m->'participant_ids' @> jsonb_build_array(p_participant_id::TEXT)
    LIMIT 1;
  END IF;
  IF v_active_question_id IS DISTINCT FROM p_question_id::TEXT THEN
    RAISE EXCEPTION 'ข้อนี้ปิดแล้วหรือเปลี่ยนข้อแล้ว กรุณาโหลดสถานะล่าสุด'
      USING ERRCODE = 'P0001', DETAIL = jsonb_build_object('code','ACTIVE_BATTLE_QUESTION_CHANGED')::TEXT;
  END IF;

  RETURN public.active_battle_submit_answer(p_session_id, p_participant_id, p_answer, p_device_token);
END;
$$;

CREATE OR REPLACE FUNCTION public.active_battle_submit_teacher_tablet_answer(
  p_session_id UUID,
  p_participant_id UUID,
  p_question_id UUID,
  p_answer JSONB,
  p_device_token UUID
) RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_row public.active_battle_sessions%ROWTYPE;
  v_active_question_id TEXT;
BEGIN
  IF v_uid IS NULL OR p_question_id IS NULL THEN
    RAISE EXCEPTION 'กรุณาโหลดคำถามล่าสุดและเข้าสู่ระบบก่อนตอบ';
  END IF;
  SELECT * INTO v_row FROM public.active_battle_sessions WHERE id = p_session_id FOR UPDATE;
  IF NOT FOUND OR v_row.status NOT IN ('qualifying','battle')
     OR v_row.state->>'input_mode' <> 'teacher_tablet' THEN
    RAISE EXCEPTION 'การแข่งขันนี้ไม่ได้เปิดรับคำตอบจาก iPad ครู';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.teachers t WHERE t.id = v_row.teacher_id AND t.profile_id = v_uid)
     AND public.get_user_role() <> 'admin' THEN
    RAISE EXCEPTION 'เฉพาะครูผู้จัดเท่านั้นที่ควบคุม iPad ได้';
  END IF;

  IF v_row.status = 'qualifying' THEN
    v_active_question_id := v_row.state->'current_question'->>'id';
  ELSE
    SELECT m->'question'->>'id' INTO v_active_question_id
    FROM jsonb_array_elements(v_row.state->'matches') m
    WHERE m->>'status' = 'open' AND m->'participant_ids' @> jsonb_build_array(p_participant_id::TEXT)
    LIMIT 1;
  END IF;
  IF v_active_question_id IS DISTINCT FROM p_question_id::TEXT THEN
    RAISE EXCEPTION 'ข้อนี้ปิดแล้วหรือเปลี่ยนข้อแล้ว กรุณาโหลดสถานะล่าสุด'
      USING ERRCODE = 'P0001', DETAIL = jsonb_build_object('code','ACTIVE_BATTLE_QUESTION_CHANGED')::TEXT;
  END IF;

  RETURN public.active_battle_submit_teacher_tablet_answer(p_session_id, p_participant_id, p_answer, p_device_token);
END;
$$;

REVOKE ALL ON FUNCTION public.active_battle_submit_answer(UUID,UUID,JSONB,UUID) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.active_battle_submit_teacher_tablet_answer(UUID,UUID,JSONB,UUID) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.active_battle_submit_answer(UUID,UUID,UUID,JSONB,UUID) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.active_battle_submit_teacher_tablet_answer(UUID,UUID,UUID,JSONB,UUID) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.active_battle_submit_answer(UUID,UUID,UUID,JSONB,UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.active_battle_submit_teacher_tablet_answer(UUID,UUID,UUID,JSONB,UUID) TO authenticated;

-- Match the existing donation-tier resolver: tiers are sorted by configured
-- threshold, and the same default thresholds are used when no custom list is set.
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
  v_tier_source TEXT;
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

  SELECT NULLIF(btrim(sc.value), '') INTO v_tier_source
  FROM public.system_config sc WHERE sc.key = 'donationStickerTiers';
  v_tier_source := COALESCE(v_tier_source, E'49|\n99|\n149|\n199|\n249|');
  WITH parsed AS (
    SELECT split_part(btrim(x.line), '|', 1)::INTEGER AS amount, x.ordinality
    FROM regexp_split_to_table(v_tier_source, E'\\n') WITH ORDINALITY AS x(line, ordinality)
    WHERE split_part(btrim(x.line), '|', 1) ~ '^[0-9]+$'
      AND split_part(btrim(x.line), '|', 1)::INTEGER > 0
  ), tiers AS (
    SELECT row_number() OVER (ORDER BY amount, ordinality)::INTEGER AS tier, amount
    FROM parsed
  )
  SELECT COALESCE(MAX(tier), 0)::INTEGER INTO v_amount_tier
  FROM tiers WHERE amount <= v_total;

  RETURN GREATEST(v_selected, v_amount_tier);
END;
$$;
