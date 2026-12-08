-- Bound pasted JSON at the server boundary and keep the old, unbounded RPC
-- private. The wrapper preserves the existing import validation and writes.
CREATE OR REPLACE FUNCTION public.active_battle_import_questions_json_limited(
  p_bank_id UUID, p_questions JSONB
) RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'กรุณาเข้าสู่ระบบ'; END IF;
  IF p_questions IS NOT NULL AND octet_length(p_questions::TEXT) > 1048576 THEN
    RAISE EXCEPTION 'ข้อมูล JSON เกิน 1 MB กรุณาแบ่งนำเข้าเป็นชุดเล็กลง';
  END IF;
  RETURN public.active_battle_import_questions_json(p_bank_id, p_questions);
END;
$$;

REVOKE ALL ON FUNCTION public.active_battle_import_questions_json(UUID,JSONB) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.active_battle_import_questions_json_limited(UUID,JSONB) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.active_battle_import_questions_json_limited(UUID,JSONB) TO authenticated;

-- Teams using the shared teacher tablet have no student phone to rename from.
-- Let the session owner set their display names while the lobby is still open.
CREATE OR REPLACE FUNCTION public.active_battle_teacher_rename_team(
  p_session_id UUID, p_participant_id UUID, p_team_name TEXT
) RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_row public.active_battle_sessions%ROWTYPE;
  v_events JSONB;
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'กรุณาเข้าสู่ระบบ'; END IF;
  IF length(btrim(COALESCE(p_team_name,''))) NOT BETWEEN 2 AND 32 THEN
    RAISE EXCEPTION 'ชื่อทีมต้องมี 2 ถึง 32 ตัวอักษร';
  END IF;
  SELECT * INTO v_row FROM public.active_battle_sessions WHERE id = p_session_id FOR UPDATE;
  IF NOT FOUND OR v_row.status <> 'lobby'
     OR v_row.state->>'mode' <> 'team' OR v_row.state->>'input_mode' <> 'teacher_tablet' THEN
    RAISE EXCEPTION 'ตั้งชื่อทีมจาก iPad ครูได้เฉพาะห้องทีมที่กำลังรอเริ่ม';
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM public.teachers t WHERE t.id = v_row.teacher_id AND t.profile_id = v_uid
  ) AND public.get_user_role() <> 'admin'
    AND NOT EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = v_uid AND p.is_also_admin IS TRUE) THEN
    RAISE EXCEPTION 'เฉพาะครูผู้จัดการแข่งขันเท่านั้นที่ตั้งชื่อทีมได้';
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM jsonb_array_elements(v_row.state->'participants') participant
    WHERE participant->>'id' = p_participant_id::TEXT AND participant->>'kind' = 'team'
  ) THEN RAISE EXCEPTION 'ไม่พบทีมในห้องแข่งขันนี้'; END IF;

  v_events := COALESCE(v_row.state->'events','[]'::JSONB) || jsonb_build_array(jsonb_build_object(
    'action','rename_team','at',now(),'actor_teacher_id',v_row.teacher_id,
    'participant_id',p_participant_id,'team_name',btrim(p_team_name)
  ));
  IF jsonb_array_length(v_events) > 100 THEN
    SELECT COALESCE(jsonb_agg(value ORDER BY ordinality),'[]'::JSONB) INTO v_events
    FROM jsonb_array_elements(v_events) WITH ORDINALITY x(value,ordinality)
    WHERE ordinality > jsonb_array_length(v_events) - 100;
  END IF;
  UPDATE public.active_battle_sessions
  SET state = jsonb_set(
        jsonb_set(state, '{participants}', (
          SELECT jsonb_agg(CASE WHEN participant->>'id' = p_participant_id::TEXT
            THEN jsonb_set(jsonb_set(participant,'{team_name}',to_jsonb(btrim(p_team_name)),true),
              '{display_name}',to_jsonb(btrim(p_team_name)),true)
            ELSE participant END ORDER BY ordinality)
          FROM jsonb_array_elements(state->'participants') WITH ORDINALITY x(participant,ordinality)
        ), true),
        '{events}', v_events, true
      ),
      state_version = state_version + 1,
      updated_at = now()
  WHERE id = p_session_id;
END;
$$;

REVOKE ALL ON FUNCTION public.active_battle_teacher_rename_team(UUID,UUID,TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.active_battle_teacher_rename_team(UUID,UUID,TEXT) TO authenticated;

-- One shared teacher tablet cannot run parallel matches or a fair simultaneous
-- speed qualification. Prepare a power-of-two bracket by teacher selection or
-- a server-side random draw before the teacher starts the session.
CREATE OR REPLACE FUNCTION public.active_battle_prepare_tablet_bracket(
  p_session_id UUID, p_participant_ids UUID[] DEFAULT NULL
) RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_row public.active_battle_sessions%ROWTYPE;
  v_participant_ids UUID[];
  v_selected UUID[];
  v_target INTEGER := 1;
  v_total INTEGER;
  v_method TEXT;
  v_events JSONB;
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'กรุณาเข้าสู่ระบบ'; END IF;
  SELECT * INTO v_row FROM public.active_battle_sessions WHERE id = p_session_id FOR UPDATE;
  IF NOT FOUND OR v_row.status <> 'lobby'
     OR v_row.state->>'mode' <> 'team' OR v_row.state->>'input_mode' <> 'teacher_tablet' THEN
    RAISE EXCEPTION 'จัดสายแบบ iPad ได้เฉพาะห้องทีมที่กำลังรอเริ่ม';
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM public.teachers t WHERE t.id = v_row.teacher_id AND t.profile_id = v_uid
  ) AND public.get_user_role() <> 'admin'
    AND NOT EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = v_uid AND p.is_also_admin IS TRUE) THEN
    RAISE EXCEPTION 'เฉพาะครูผู้จัดการแข่งขันเท่านั้นที่จัดสายได้';
  END IF;

  SELECT array_agg((p->>'id')::UUID ORDER BY ordinality), count(*)::INTEGER
  INTO v_participant_ids, v_total
  FROM jsonb_array_elements(v_row.state->'participants') WITH ORDINALITY x(p,ordinality)
  WHERE p->>'kind' = 'team';
  WHILE v_target * 2 <= COALESCE(v_total,0) LOOP v_target := v_target * 2; END LOOP;
  IF COALESCE(v_total,0) < 2 THEN RAISE EXCEPTION 'ต้องมีอย่างน้อย 2 ทีม'; END IF;

  IF p_participant_ids IS NULL THEN
    SELECT array_agg(id) INTO v_selected FROM (
      SELECT unnest(v_participant_ids) AS id ORDER BY random() LIMIT v_target
    ) draw;
    v_method := 'random';
  ELSE
    IF cardinality(p_participant_ids) <> v_target
       OR (SELECT count(DISTINCT id) FROM unnest(p_participant_ids) id) <> v_target
       OR NOT (v_participant_ids @> p_participant_ids) THEN
      RAISE EXCEPTION 'เลือกทีมได้ % ทีมพอดี และต้องเลือกจากรายชื่อในห้อง', v_target;
    END IF;
    v_selected := p_participant_ids;
    v_method := 'teacher_selected';
  END IF;

  v_events := COALESCE(v_row.state->'events','[]'::JSONB) || jsonb_build_array(jsonb_build_object(
    'action','prepare_tablet_bracket','at',now(),'actor_teacher_id',v_row.teacher_id,
    'method',v_method,'bracket_size',v_target,'participant_ids',to_jsonb(v_selected)
  ));
  IF jsonb_array_length(v_events) > 100 THEN
    SELECT COALESCE(jsonb_agg(value ORDER BY ordinality),'[]'::JSONB) INTO v_events
    FROM jsonb_array_elements(v_events) WITH ORDINALITY x(value,ordinality)
    WHERE ordinality > jsonb_array_length(v_events) - 100;
  END IF;
  UPDATE public.active_battle_sessions
  SET state = jsonb_set(jsonb_set(jsonb_set(v_row.state,
        '{tablet_bracket_ids}',to_jsonb(v_selected),true),
        '{tablet_bracket_method}',to_jsonb(v_method),true),
        '{events}',v_events,true),
      state_version = state_version + 1, updated_at = now()
  WHERE id = p_session_id;
  RETURN jsonb_build_object('bracket_size',v_target,'selected_ids',to_jsonb(v_selected),'method',v_method);
END;
$$;

REVOKE ALL ON FUNCTION public.active_battle_prepare_tablet_bracket(UUID,UUID[]) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.active_battle_prepare_tablet_bracket(UUID,UUID[]) TO authenticated;

-- Replace start to use the prepared tablet bracket while preserving all other
-- session ownership, readiness, monthly quota, and mobile qualification rules.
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
  v_selected UUID[];
BEGIN
  IF v_uid IS NULL THEN RAISE EXCEPTION 'กรุณาเข้าสู่ระบบ'; END IF;
  SELECT * INTO v_row FROM public.active_battle_sessions WHERE id = p_session_id FOR UPDATE;
  IF NOT FOUND OR v_row.status <> 'lobby' THEN RAISE EXCEPTION 'การแข่งขันไม่อยู่ในสถานะรอเริ่ม'; END IF;
  IF NOT EXISTS (SELECT 1 FROM public.teachers t WHERE t.id = v_row.teacher_id AND t.profile_id = v_uid)
     AND public.get_user_role() <> 'admin'
     AND NOT EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = v_uid AND p.is_also_admin IS TRUE) THEN
    RAISE EXCEPTION 'เฉพาะครูผู้จัดการแข่งขันเท่านั้นที่เริ่มได้';
  END IF;
  IF v_row.state->>'mode' = 'individual' AND v_row.state->>'input_mode' = 'teacher_tablet' THEN
    RAISE EXCEPTION 'การแข่งขันเดี่ยวต้องใช้บัญชีนักเรียนบนอุปกรณ์ของตนเอง';
  END IF;

  v_state := v_row.state;
  IF v_state->>'mode' = 'team' AND v_state->>'input_mode' = 'teacher_tablet'
     AND jsonb_typeof(v_state->'tablet_bracket_ids') = 'array' THEN
    SELECT array_agg(value::TEXT::UUID) INTO v_selected
    FROM jsonb_array_elements_text(v_state->'tablet_bracket_ids') value;
  END IF;
  SELECT COALESCE(jsonb_agg(p ORDER BY ordinality), '[]'::JSONB)
    INTO v_eligible
  FROM jsonb_array_elements(v_state->'participants') WITH ORDINALITY x(p, ordinality)
  WHERE CASE
    WHEN v_state->>'mode' = 'individual'
      THEN COALESCE((p->>'ready')::BOOLEAN, false) AND p->>'device_token' IS NOT NULL
    WHEN v_state->>'input_mode' = 'student_devices'
      THEN p->>'representative_student_id' IS NOT NULL AND p->>'device_token' IS NOT NULL
    WHEN v_state->>'mode' = 'team' AND v_state->>'input_mode' = 'teacher_tablet'
      THEN v_selected IS NULL OR (p->>'id')::UUID = ANY(v_selected)
    ELSE false
  END;
  v_count := jsonb_array_length(v_eligible);
  IF v_count < 2 THEN RAISE EXCEPTION 'ต้องมีผู้แข่งขันหรือทีมที่พร้อมอย่างน้อย 2 ราย'; END IF;
  WHILE v_target * 2 <= v_count LOOP v_target := v_target * 2; END LOOP;
  IF v_state->>'mode' = 'team' AND v_state->>'input_mode' = 'teacher_tablet'
     AND v_count <> v_target THEN
    RAISE EXCEPTION 'กรุณาสุ่มหรือเลือกทีมเข้ารอบ % ทีมก่อนเริ่มการแข่งขัน',v_target;
  END IF;

  IF v_state->>'mode' = 'team' AND v_state->>'input_mode' = 'teacher_tablet' THEN
    v_state := jsonb_set(v_state,'{participants}',(
      SELECT COALESCE(jsonb_agg(CASE WHEN (p->>'id')::UUID = ANY(ARRAY(SELECT (e->>'id')::UUID FROM jsonb_array_elements(v_eligible) e))
        THEN jsonb_set(jsonb_set(p,'{qualified}','true'::JSONB,true),'{eliminated}','false'::JSONB,true)
        ELSE jsonb_set(jsonb_set(p,'{qualified}','false'::JSONB,true),'{eliminated}','true'::JSONB,true)
        END ORDER BY ordinality),'[]'::JSONB)
      FROM jsonb_array_elements(v_state->'participants') WITH ORDINALITY x(p,ordinality)
    ),true);
  ELSE
    v_state := jsonb_set(v_state, '{participants}', v_eligible, true);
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

  IF COALESCE((v_state->'settings'->>'qualification_enabled')::BOOLEAN, true)
     AND v_state->>'input_mode' <> 'teacher_tablet' AND v_count <> v_target THEN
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
    SELECT COALESCE(jsonb_agg(CASE WHEN COALESCE((p->>'qualified')::BOOLEAN,false) THEN p
      ELSE jsonb_set(p,'{qualified}','true'::JSONB,true) END ORDER BY ordinality),'[]'::JSONB)
      INTO v_candidate_ids
    FROM jsonb_array_elements(v_state->'participants') WITH ORDINALITY x(p,ordinality)
    WHERE v_state->>'mode' = 'team' AND v_state->>'input_mode' = 'teacher_tablet'
       OR NOT COALESCE((p->>'eliminated')::BOOLEAN,false);
    v_state := jsonb_set(v_state,'{participants}',v_candidate_ids,true);
    v_state := jsonb_set(v_state,'{phase}','"battle"'::JSONB,true);
    v_state := public.active_battle_build_round(v_state);
    v_status := v_state->>'status';
  END IF;
  UPDATE public.active_battle_sessions
    SET status = v_status, state = v_state,
        state_version = state_version + 1, updated_at = now()
    WHERE id = p_session_id;
  RETURN jsonb_build_object('status',v_status,'participant_count',v_count,'bracket_size',v_target);
END;
$$;

-- For tablet teams, keep one match open at a time; a shared iPad cannot accept
-- answers from every parallel pair fairly. Mobile matches remain parallel.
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
  v_round INTEGER := COALESCE((p_state->>'round_no')::INTEGER,0)+1;
  v_deadline TIMESTAMPTZ;
  v_points INTEGER := COALESCE((p_state->'settings'->>'points_to_win')::INTEGER,3);
  v_seconds INTEGER := COALESCE((p_state->'settings'->>'question_seconds')::INTEGER,15);
  v_seeding TEXT := COALESCE(p_state->'settings'->>'seeding','mixed');
  v_difficulties JSONB := COALESCE(p_state->'settings'->'round_difficulties','["easy","normal","hard","expert","legendary"]'::JSONB);
  v_difficulty TEXT;
  v_pick JSONB;
  v_out JSONB := p_state;
  v_serial BOOLEAN := p_state->>'mode'='team' AND p_state->>'input_mode'='teacher_tablet';
BEGIN
  v_difficulty := COALESCE(NULLIF(v_difficulties->>(v_round-1),''),
    NULLIF(v_difficulties->>(jsonb_array_length(v_difficulties)-1),''),'legendary');
  SELECT array_agg((p->>'id')::UUID ORDER BY
      CASE WHEN p->>'seed' ~ '^[0-9]+$' THEN (p->>'seed')::INTEGER END NULLS LAST, random()) INTO v_ids
  FROM jsonb_array_elements(p_state->'participants') p
  WHERE COALESCE((p->>'qualified')::BOOLEAN,false) AND NOT COALESCE((p->>'eliminated')::BOOLEAN,false);
  v_n := COALESCE(array_length(v_ids,1),0);
  IF v_n=1 THEN
    RETURN jsonb_set(jsonb_set(jsonb_set(v_out,'{status}','"completed"'::JSONB,true),'{phase}','"completed"'::JSONB,true),'{winner_id}',to_jsonb(v_ids[1]::TEXT),true);
  END IF;
  IF v_n<2 OR v_n%2<>0 THEN
    RETURN jsonb_set(jsonb_set(v_out,'{status}','"paused"'::JSONB,true),'{pause_reason}','"bracket_not_even"'::JSONB,true);
  END IF;
  IF jsonb_typeof(v_out->'matches')='array' AND jsonb_array_length(v_out->'matches')>0 THEN
    v_out := jsonb_set(v_out,'{round_history}',COALESCE(v_out->'round_history','[]'::JSONB)||jsonb_build_array(
      jsonb_build_object('round_no',v_out->'round_no','matches',v_out->'matches')),true);
  END IF;
  FOR v_i IN 1..(v_n/2) LOOP
    IF v_seeding='strong_vs_strong' THEN v_a:=v_ids[(v_i*2)-1]; v_b:=v_ids[v_i*2];
    ELSE v_a:=v_ids[v_i]; v_b:=v_ids[v_n-v_i+1]; END IF;
    IF v_serial AND v_i>1 THEN
      v_match := jsonb_build_object('id',gen_random_uuid(),'participant_ids',jsonb_build_array(v_a,v_b),
        'scores',jsonb_build_object(v_a::TEXT,0,v_b::TEXT,0),'question_no',0,'used_question_ids','[]'::JSONB,
        'submissions','{}'::JSONB,'status','pending','winner_id',NULL,'points_to_win',v_points,
        'round_difficulty',v_difficulty);
    ELSE
      v_pick := public.active_battle_pick_question(p_state,v_difficulty,'[]'::JSONB);
      v_question := v_pick->'question';
      IF v_question IS NULL THEN
        RETURN jsonb_set(jsonb_set(v_out,'{status}','"paused"'::JSONB,true),'{pause_reason}','"question_pool_empty"'::JSONB,true);
      END IF;
      v_deadline := now()+make_interval(secs=>COALESCE(NULLIF((v_question->>'time_limit_seconds')::INTEGER,0),v_seconds));
      v_match := jsonb_build_object('id',gen_random_uuid(),'participant_ids',jsonb_build_array(v_a,v_b),
        'scores',jsonb_build_object(v_a::TEXT,0,v_b::TEXT,0),'question',v_question,'question_no',1,
        'used_question_ids',jsonb_build_array(v_question->'id'),'opened_at',now(),'deadline_at',v_deadline,
        'submissions','{}'::JSONB,'status','open','winner_id',NULL,'points_to_win',v_points,
        'round_difficulty',v_difficulty,'question_fallback',COALESCE((v_pick->>'fallback')::BOOLEAN,false));
    END IF;
    v_matches := v_matches||jsonb_build_array(v_match);
  END LOOP;
  v_out := jsonb_set(v_out,'{matches}',v_matches,true);
  v_out := jsonb_set(v_out,'{round_no}',to_jsonb(v_round),true);
  v_out := jsonb_set(v_out,'{phase}','"battle"'::JSONB,true);
  v_out := jsonb_set(v_out,'{status}','"battle"'::JSONB,true);
  v_out := jsonb_set(v_out,'{current_question}','null'::JSONB,true);
  RETURN v_out-'qualification';
END;
$$;

CREATE OR REPLACE FUNCTION public.active_battle_close_match(p_state JSONB,p_match_index INTEGER)
RETURNS JSONB
LANGUAGE plpgsql
SET search_path = ''
AS $$
DECLARE
  v_match JSONB := p_state->'matches'->p_match_index;
  v_ids JSONB := v_match->'participant_ids';
  v_subs JSONB := COALESCE(v_match->'submissions','{}'::JSONB);
  v_a TEXT := v_ids->>0; v_b TEXT := v_ids->>1;
  v_sa JSONB := v_subs->v_a; v_sb JSONB := v_subs->v_b;
  v_a_correct BOOLEAN := COALESCE((v_sa->>'correct')::BOOLEAN,false);
  v_b_correct BOOLEAN := COALESCE((v_sb->>'correct')::BOOLEAN,false);
  v_scores JSONB := v_match->'scores';
  v_a_score INTEGER := COALESCE((v_scores->>v_a)::INTEGER,0);
  v_b_score INTEGER := COALESCE((v_scores->>v_b)::INTEGER,0);
  v_a_ms INTEGER := (v_sa->>'response_ms')::INTEGER;
  v_b_ms INTEGER := (v_sb->>'response_ms')::INTEGER;
  v_tolerance INTEGER := COALESCE((p_state->'settings'->>'tie_tolerance_ms')::INTEGER,200);
  v_points INTEGER := COALESCE((v_match->>'points_to_win')::INTEGER,3);
  v_winner TEXT; v_loser TEXT; v_question JSONB; v_pick JSONB;
  v_used JSONB := COALESCE(v_match->'used_question_ids','[]'::JSONB);
  v_history JSONB := COALESCE(v_match->'history','[]'::JSONB);
  v_result JSONB; v_state JSONB := p_state; v_deadline TIMESTAMPTZ;
  v_next JSONB; v_next_idx INTEGER;
BEGIN
  IF v_match IS NULL OR v_match->>'status'<>'open' THEN RETURN v_state; END IF;
  IF v_a_correct AND NOT v_b_correct THEN v_a_score:=v_a_score+1;
  ELSIF v_b_correct AND NOT v_a_correct THEN v_b_score:=v_b_score+1;
  ELSIF v_a_correct AND v_b_correct AND abs(v_a_ms-v_b_ms)>v_tolerance THEN
    IF v_a_ms<v_b_ms THEN v_a_score:=v_a_score+1; ELSE v_b_score:=v_b_score+1; END IF;
  END IF;
  v_scores:=jsonb_set(jsonb_set(v_scores,ARRAY[v_a],to_jsonb(v_a_score),true),ARRAY[v_b],to_jsonb(v_b_score),true);
  IF v_a_score>=v_points THEN v_winner:=v_a; v_loser:=v_b;
  ELSIF v_b_score>=v_points THEN v_winner:=v_b; v_loser:=v_a; END IF;
  v_result:=jsonb_build_object('scores',v_scores,'winner_id',v_winner,'a_correct',v_a_correct,'b_correct',v_b_correct,
    'a_response_ms',v_a_ms,'b_response_ms',v_b_ms);
  v_history:=v_history||jsonb_build_array(jsonb_build_object('question',v_match->'question','submissions',v_subs,'result',v_result,'closed_at',now()));

  IF v_winner IS NOT NULL THEN
    v_match:=jsonb_set(jsonb_set(jsonb_set(jsonb_set(jsonb_set(v_match,'{scores}',v_scores,true),'{history}',v_history,true),
      '{status}','"complete"'::JSONB,true),'{winner_id}',to_jsonb(v_winner),true),'{result}',v_result,true);
    v_state:=jsonb_set(v_state,ARRAY['matches',p_match_index::TEXT],v_match,true);
    v_state:=jsonb_set(v_state,'{participants}',(
      SELECT COALESCE(jsonb_agg(CASE WHEN p->>'id'=v_loser
        THEN jsonb_set(jsonb_set(p,'{eliminated}','true'::JSONB,true),'{qualified}','false'::JSONB,true) ELSE p END ORDER BY ordinality),'[]'::JSONB)
      FROM jsonb_array_elements(v_state->'participants') WITH ORDINALITY x(p,ordinality)
    ),true);
    IF v_state->>'mode'='team' AND v_state->>'input_mode'='teacher_tablet' THEN
      SELECT ordinality::INTEGER-1,m INTO v_next_idx,v_next
      FROM jsonb_array_elements(v_state->'matches') WITH ORDINALITY x(m,ordinality)
      WHERE m->>'status'='pending' ORDER BY ordinality LIMIT 1;
      IF v_next IS NOT NULL THEN
        v_pick:=public.active_battle_pick_question(v_state,COALESCE(v_next->>'round_difficulty','normal'),'[]'::JSONB);
        v_question:=v_pick->'question';
        IF v_question IS NULL THEN
          RETURN jsonb_set(jsonb_set(jsonb_set(v_state,'{status}','"paused"'::JSONB,true),'{phase}','"paused"'::JSONB,true),'{pause_reason}','"question_pool_empty"'::JSONB,true);
        END IF;
        v_deadline:=now()+make_interval(secs=>COALESCE(NULLIF((v_question->>'time_limit_seconds')::INTEGER,0),(v_state->'settings'->>'question_seconds')::INTEGER,15));
        v_next:=jsonb_set(v_next,'{question}',v_question,true);
        v_next:=jsonb_set(v_next,'{question_no}','1'::JSONB,true);
        v_next:=jsonb_set(v_next,'{used_question_ids}',jsonb_build_array(v_question->'id'),true);
        v_next:=jsonb_set(v_next,'{opened_at}',to_jsonb(now()),true);
        v_next:=jsonb_set(v_next,'{deadline_at}',to_jsonb(v_deadline),true);
        v_next:=jsonb_set(v_next,'{submissions}','{}'::JSONB,true);
        v_next:=jsonb_set(v_next,'{question_fallback}',to_jsonb(COALESCE((v_pick->>'fallback')::BOOLEAN,false)),true);
        v_next:=jsonb_set(v_next,'{status}','"open"'::JSONB,true);
        v_state:=jsonb_set(v_state,ARRAY['matches',v_next_idx::TEXT],v_next,true);
      END IF;
    END IF;
    RETURN v_state;
  END IF;

  v_pick:=public.active_battle_pick_question(v_state,COALESCE(v_match->>'round_difficulty','normal'),v_used);
  v_question:=v_pick->'question';
  IF v_question IS NULL THEN
    v_match:=jsonb_set(jsonb_set(jsonb_set(jsonb_set(v_match,'{scores}',v_scores,true),'{history}',v_history,true),
      '{status}','"paused"'::JSONB,true),'{result}',v_result,true);
    v_state:=jsonb_set(jsonb_set(jsonb_set(v_state,'{status}','"paused"'::JSONB,true),'{phase}','"paused"'::JSONB,true),'{pause_reason}','"match_question_pool_empty"'::JSONB,true);
    RETURN jsonb_set(v_state,ARRAY['matches',p_match_index::TEXT],v_match,true);
  END IF;
  v_used:=v_used||jsonb_build_array(v_question->'id');
  v_deadline:=now()+make_interval(secs=>COALESCE(NULLIF((v_question->>'time_limit_seconds')::INTEGER,0),(v_state->'settings'->>'question_seconds')::INTEGER,15));
  v_match:=jsonb_set(v_match,'{scores}',v_scores,true);
  v_match:=jsonb_set(v_match,'{history}',v_history,true);
  v_match:=jsonb_set(v_match,'{used_question_ids}',v_used,true);
  v_match:=jsonb_set(v_match,'{question}',v_question,true);
  v_match:=jsonb_set(v_match,'{question_fallback}',to_jsonb(COALESCE((v_pick->>'fallback')::BOOLEAN,false)),true);
  v_match:=jsonb_set(v_match,'{question_no}',to_jsonb(COALESCE((v_match->>'question_no')::INTEGER,1)+1),true);
  v_match:=jsonb_set(v_match,'{opened_at}',to_jsonb(now()),true);
  v_match:=jsonb_set(v_match,'{deadline_at}',to_jsonb(v_deadline),true);
  v_match:=jsonb_set(v_match,'{submissions}','{}'::JSONB,true);
  v_match:=jsonb_set(v_match,'{result}',v_result,true);
  RETURN jsonb_set(v_state,ARRAY['matches',p_match_index::TEXT],v_match,true);
END;
$$;
