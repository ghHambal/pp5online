CREATE SCHEMA IF NOT EXISTS private;
GRANT USAGE ON SCHEMA private TO authenticated;

-- Both preview and save resolve the same active roster and central score column.
CREATE FUNCTION private.import_life_skill_parade(
  p_payload jsonb, p_overwrite boolean, p_expected_preview text
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_year integer;
  v_semester integer;
  v_column integer;
  v_max numeric;
  v_preview jsonb;
  v_targets jsonb;
  v_version text;
  v_teacher integer;
  v_updated integer;
  v_inserted integer;
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND (role = 'admin' OR is_also_admin IS TRUE)
  ) THEN
    RAISE EXCEPTION 'เฉพาะผู้ดูแลระบบที่นำเข้าคะแนนเดินสวนสนามได้' USING ERRCODE = '42501';
  END IF;

  IF jsonb_typeof(p_payload) IS DISTINCT FROM 'object'
    OR coalesce(p_payload->>'academic_year', '') !~ '^[0-9]{4}$'
    OR coalesce(p_payload->>'semester', '') NOT IN ('1', '2')
    OR jsonb_typeof(p_payload->'rooms') IS DISTINCT FROM 'array'
    OR jsonb_typeof(p_payload->'students') IS DISTINCT FROM 'array' THEN
    RAISE EXCEPTION 'JSON ต้องระบุ academic_year, semester, rooms และ students ตามตัวอย่าง';
  END IF;
  IF jsonb_array_length(p_payload->'rooms') + jsonb_array_length(p_payload->'students') NOT BETWEEN 1 AND 5000 THEN
    RAISE EXCEPTION 'กรุณาใส่คะแนน 1–5,000 รายการต่อครั้ง';
  END IF;

  IF p_expected_preview IS NOT NULL THEN
    PERFORM 1 FROM public.system_config WHERE key IN ('academicYear', 'semester') ORDER BY key FOR SHARE;
  END IF;
  SELECT (max(value) FILTER (WHERE key = 'academicYear'))::integer,
         (max(value) FILTER (WHERE key = 'semester'))::integer
  INTO v_year, v_semester
  FROM public.system_config WHERE key IN ('academicYear', 'semester');
  IF (p_payload->>'academic_year')::integer IS DISTINCT FROM v_year
    OR (p_payload->>'semester')::integer IS DISTINCT FROM v_semester THEN
    RAISE EXCEPTION 'ภาคเรียนใน JSON ไม่ตรงกับภาคเรียนปัจจุบัน';
  END IF;

  SELECT id, max_score INTO v_column, v_max FROM public.life_skill_columns
  WHERE academic_year = v_year AND semester = v_semester AND category = 'สามัญ' AND name = 'เดินสวนสนาม'
  FOR SHARE;
  IF NOT FOUND OR v_max IS NULL OR v_max <= 0 THEN
    RAISE EXCEPTION 'ยังไม่ได้ตั้งหัวข้อและคะแนนเต็มเดินสวนสนามสำหรับภาคเรียนนี้';
  END IF;
  IF p_expected_preview IS NOT NULL THEN
    PERFORM pg_advisory_xact_lock(741904, v_column);
  END IF;

  WITH input AS (
    SELECT 'room' AS kind, ord AS line, val->>'room' AS label, val->'score' AS raw_score,
      jsonb_typeof(val->'room') = 'string' AS label_valid
    FROM jsonb_array_elements(p_payload->'rooms') WITH ORDINALITY AS room_input(val, ord)
    UNION ALL
    SELECT 'student', ord, val->>'student_code', val->'score', jsonb_typeof(val->'student_code') = 'string'
    FROM jsonb_array_elements(p_payload->'students') WITH ORDINALITY AS student_input(val, ord)
  ), normalized AS (
    SELECT *, lower(regexp_replace(translate(label, '๐๑๒๓๔๕๖๗๘๙', '0123456789'), '[[:space:]]+', '', 'g')) AS input_key,
      CASE WHEN jsonb_typeof(raw_score) = 'number' THEN (raw_score #>> '{}')::numeric END AS score
    FROM input
  ), roster AS MATERIALIZED (
    SELECT id, student_code, main_room,
      lower(regexp_replace(translate(main_room, '๐๑๒๓๔๕๖๗๘๙', '0123456789'), '[[:space:]]+', '', 'g')) AS room_key
    FROM public.students WHERE is_active IS TRUE AND nullif(btrim(main_room), '') IS NOT NULL
  ), room_aliases AS (
    SELECT DISTINCT main_room, room_key,
      substring(room_key FROM '^(ม\.[0-9]+/[0-9]+|ปวช\.[0-9]+/[0-9]+)') AS short_key
    FROM roster
  ), room_matches AS (
    SELECT n.line, array_agg(r.main_room ORDER BY r.main_room) AS rooms
    FROM normalized n JOIN room_aliases r ON n.input_key IN (r.room_key, r.short_key)
    WHERE n.kind = 'room' GROUP BY n.line
  ), resolved AS (
    SELECT n.kind, n.line, n.label, n.score, s.id AS student_id,
      CASE WHEN n.kind = 'room' THEN m.rooms[1] ELSE s.main_room END AS room,
      CASE
        WHEN n.label_valid IS NOT TRUE OR length(coalesce(n.input_key, '')) NOT BETWEEN 1 AND 150
          THEN 'ต้องระบุชื่อห้องหรือรหัสนักเรียนเป็นข้อความ'
        WHEN n.score IS NULL OR n.score < 0 OR n.score > v_max OR n.score <> round(n.score, 2)
          THEN 'คะแนนต้องเป็นตัวเลขระหว่าง 0 ถึง ' || v_max || ' และมีทศนิยมได้ไม่เกิน 2 ตำแหน่ง'
        WHEN n.kind = 'room' AND cardinality(m.rooms) > 1 THEN 'พบหลายห้อง กรุณาระบุชื่อห้องเต็ม'
        WHEN n.kind = 'room' AND m.rooms IS NULL THEN 'ไม่พบห้องที่มีนักเรียนในทะเบียนปัจจุบัน'
        WHEN n.kind = 'student' AND s.id IS NULL THEN 'ไม่พบรหัสนักเรียนในทะเบียนปัจจุบัน'
      END AS problem
    FROM normalized n
    LEFT JOIN room_matches m ON n.kind = 'room' AND n.line = m.line
    LEFT JOIN roster s ON n.kind = 'student'
      AND s.student_code = translate(btrim(n.label), '๐๑๒๓๔๕๖๗๘๙', '0123456789')
  ), matched AS (
    SELECT r.kind, r.line, s.id AS student_id, r.score,
      ls.score AS old_score, ls.updated_at AS old_updated_at, ls.id IS NOT NULL AS had_row
    FROM resolved r JOIN roster s ON
      (r.kind = 'room' AND s.main_room = r.room) OR (r.kind = 'student' AND s.id = r.student_id)
    LEFT JOIN public.life_skill_scores ls ON ls.column_id = v_column AND ls.student_id = s.id
    WHERE r.problem IS NULL
  ), classified AS (
    SELECT *, (count(*) OVER (PARTITION BY student_id)) > 1 AS duplicate,
      CASE WHEN old_score = score THEN 'same' WHEN old_score IS NULL THEN 'new'
           WHEN p_overwrite IS TRUE THEN 'replace' ELSE 'skip' END AS action
    FROM matched
  ), summarized AS (
    SELECT kind, line, count(*) AS matched,
      count(*) FILTER (WHERE action = 'new') AS added,
      count(*) FILTER (WHERE action = 'replace') AS replaced,
      count(*) FILTER (WHERE action = 'skip') AS skipped,
      count(*) FILTER (WHERE action = 'same') AS unchanged,
      min(old_score) AS old_min, max(old_score) AS old_max, bool_or(duplicate) AS duplicate
    FROM classified GROUP BY kind, line
  ), preview_rows AS (
    SELECT r.kind, r.line, left(r.label, 150) AS label, r.room, r.score, s.old_min, s.old_max,
      coalesce(s.matched, 0) AS matched, coalesce(s.added, 0) AS added,
      coalesce(s.replaced, 0) AS replaced, coalesce(s.skipped, 0) AS skipped,
      coalesce(s.unchanged, 0) AS unchanged,
      coalesce(r.problem, CASE WHEN s.duplicate THEN 'นักเรียนซ้ำในชุดนี้ ให้ส่งคะแนนจากรายการเดียวต่อคน' END) AS problem
    FROM resolved r LEFT JOIN summarized s USING (kind, line)
  )
  SELECT jsonb_build_object(
      'max_score', v_max,
      'rows', coalesce((SELECT jsonb_agg(to_jsonb(r) ORDER BY kind, line) FROM preview_rows r), '[]'::jsonb),
      'errors', (SELECT count(*) FROM preview_rows WHERE problem IS NOT NULL),
      'added', (SELECT count(*) FROM classified WHERE action = 'new'),
      'replaced', (SELECT count(*) FROM classified WHERE action = 'replace'),
      'skipped', (SELECT count(*) FROM classified WHERE action = 'skip'),
      'unchanged', (SELECT count(*) FROM classified WHERE action = 'same')
    ),
    coalesce((SELECT jsonb_agg(to_jsonb(c) ORDER BY student_id, kind, line) FROM classified c), '[]'::jsonb)
  INTO v_preview, v_targets;

  -- A snapshot identifier detects score, roster, or configuration changes since preview.
  v_version := md5(jsonb_build_array(v_column, v_year, v_semester, p_overwrite, v_preview, v_targets)::text);
  IF p_expected_preview IS NULL THEN
    RETURN v_preview || jsonb_build_object('preview', v_version);
  END IF;
  IF p_expected_preview <> v_version THEN
    RAISE EXCEPTION 'ข้อมูลเปลี่ยนหลังตรวจตัวอย่าง กรุณาตรวจอีกครั้งก่อนบันทึก' USING ERRCODE = '40001';
  END IF;
  IF (v_preview->>'errors')::integer <> 0 THEN
    RAISE EXCEPTION 'กรุณาแก้รายการที่มีปัญหาก่อนบันทึก';
  END IF;

  SELECT id INTO v_teacher FROM public.teachers WHERE profile_id = auth.uid() ORDER BY id LIMIT 1;
  UPDATE public.life_skill_scores ls SET score = src.score, updated_by = v_teacher, updated_at = now()
  FROM jsonb_to_recordset(v_targets) AS src(student_id integer, score numeric, old_score numeric,
    old_updated_at timestamptz, had_row boolean, action text)
  WHERE ls.column_id = v_column AND ls.student_id = src.student_id AND src.had_row
    AND src.action IN ('new', 'replace')
    AND ls.score IS NOT DISTINCT FROM src.old_score AND ls.updated_at IS NOT DISTINCT FROM src.old_updated_at;
  GET DIAGNOSTICS v_updated = ROW_COUNT;

  INSERT INTO public.life_skill_scores(student_id, column_id, score, updated_by, updated_at)
  SELECT src.student_id, v_column, src.score, v_teacher, now()
  FROM jsonb_to_recordset(v_targets) AS src(student_id integer, score numeric, had_row boolean, action text)
  WHERE NOT src.had_row AND src.action = 'new'
  ORDER BY src.student_id
  ON CONFLICT (student_id, column_id) DO NOTHING;
  GET DIAGNOSTICS v_inserted = ROW_COUNT;

  IF v_updated + v_inserted <> (v_preview->>'added')::integer + (v_preview->>'replaced')::integer THEN
    RAISE EXCEPTION 'คะแนนมีการแก้ไขพร้อมกัน กรุณาตรวจตัวอย่างอีกครั้ง' USING ERRCODE = '40001';
  END IF;
  RETURN v_preview || jsonb_build_object('saved', v_updated + v_inserted);
END;
$$;

CREATE FUNCTION public.import_life_skill_parade(
  p_payload jsonb, p_overwrite boolean DEFAULT false, p_expected_preview text DEFAULT NULL
)
RETURNS jsonb
LANGUAGE sql
SECURITY INVOKER
SET search_path = ''
AS $$
  SELECT private.import_life_skill_parade(p_payload, p_overwrite, p_expected_preview);
$$;

REVOKE EXECUTE ON FUNCTION private.import_life_skill_parade(jsonb, boolean, text) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.import_life_skill_parade(jsonb, boolean, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION private.import_life_skill_parade(jsonb, boolean, text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.import_life_skill_parade(jsonb, boolean, text) TO authenticated;
