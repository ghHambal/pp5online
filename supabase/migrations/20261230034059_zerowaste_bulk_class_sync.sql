-- Match the small set of distinct rooms first, then expand to enrolled students.
-- The previous per-student OR join can exceed the API statement timeout.
CREATE OR REPLACE FUNCTION public.import_zerowaste_cleanliness(
  p_actor uuid, p_year integer, p_semester integer, p_source text, p_period text,
  p_source_max numeric, p_scores jsonb, p_overwrite boolean, p_expected_preview text DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
DECLARE
  v_column integer;
  v_max numeric;
  v_teacher integer;
  v_summary jsonb;
  v_plan jsonb;
  v_snapshot text;
  v_updated integer;
  v_inserted integer;
  v_class_id integer;
  v_old_bulk_setting text;
BEGIN
  IF NOT EXISTS (SELECT 1 FROM public.profiles WHERE id = p_actor AND (role = 'admin' OR is_also_admin IS TRUE)) THEN
    RAISE EXCEPTION 'เฉพาะผู้ดูแลระบบที่นำเข้าคะแนนความสะอาดได้' USING ERRCODE = '42501';
  END IF;
  IF p_source NOT IN ('classes', 'students') OR p_source IS NULL
    OR coalesce(p_period, '') !~ '^(term|round:[1-9][0-9]*)$'
    OR jsonb_typeof(p_scores) IS DISTINCT FROM 'array' THEN
    RAISE EXCEPTION 'ข้อมูลคะแนนจาก ZeroWaste ไม่ถูกต้อง';
  END IF;
  IF jsonb_array_length(p_scores) > 5000 THEN RAISE EXCEPTION 'รายการคะแนนจาก ZeroWaste เกิน 5,000 รายการ'; END IF;

  IF p_expected_preview IS NOT NULL THEN
    PERFORM 1 FROM public.system_config WHERE key IN ('academicYear', 'semester') ORDER BY key FOR SHARE;
  END IF;
  IF (SELECT value FROM public.system_config WHERE key = 'academicYear') IS DISTINCT FROM p_year::text
    OR (SELECT value FROM public.system_config WHERE key = 'semester') IS DISTINCT FROM p_semester::text THEN
    RAISE EXCEPTION 'ภาคเรียนเปลี่ยนแล้ว กรุณาเปิดหน้าความสะอาดใหม่';
  END IF;
  SELECT id, max_score INTO v_column, v_max FROM public.life_skill_columns
  WHERE category = 'สามัญ' AND name = 'ความสะอาด' AND academic_year = p_year AND semester = p_semester
  FOR SHARE;
  IF v_max IS NULL OR v_max <= 0 THEN RAISE EXCEPTION 'ไม่พบคอลัมน์ความสะอาดหรือคะแนนเต็มในภาคเรียนนี้'; END IF;
  IF p_period = 'term' AND p_source_max IS DISTINCT FROM v_max THEN
    RAISE EXCEPTION 'คะแนนเต็มภาคเรียนของ ZeroWaste ไม่ตรงกับ ปพ.5 กรุณาตรวจการตั้งค่าคะแนนเต็ม';
  END IF;
  IF p_expected_preview IS NOT NULL THEN PERFORM pg_advisory_xact_lock(741904, v_column); END IF;

  WITH incoming AS (
    SELECT ord, btrim(item->>'identifier') AS identifier,
      CASE WHEN jsonb_typeof(item->'score') = 'number' THEN (item->>'score')::numeric END AS score
    FROM jsonb_array_elements(p_scores) WITH ORDINALITY AS incoming_rows(item, ord)
  ), source_rows AS MATERIALIZED (
    SELECT *, lower(regexp_replace(translate(identifier, '๐๑๒๓๔๕๖๗๘๙', '0123456789'), '[[:space:]]+', '', 'g')) AS room_key,
      score BETWEEN 0 AND v_max AND score = round(score, 2) AS valid_score
    FROM incoming
  ), roster AS MATERIALIZED (
    SELECT id, student_code, main_room FROM public.students
    WHERE is_active IS TRUE AND nullif(btrim(main_room), '') IS NOT NULL
  ), room_keys AS MATERIALIZED (
    SELECT main_room, room_key,
      regexp_replace(room_key, '^(ม\.[1-6])/[0-9]+([^0-9].*)$', '\1\2') AS room_alias
    FROM (SELECT DISTINCT main_room,
      lower(regexp_replace(translate(main_room, '๐๑๒๓๔๕๖๗๘๙', '0123456789'), '[[:space:]]+', '', 'g')) AS room_key
      FROM roster) normalized_rooms
  ), matched_roster AS (
    SELECT s.ord, s.score, r.id, r.main_room
    FROM source_rows s JOIN room_keys k ON s.room_key IN (k.room_key, k.room_alias)
    JOIN roster r ON r.main_room = k.main_room
    WHERE p_source = 'classes' AND s.valid_score
    UNION ALL
    SELECT s.ord, s.score, r.id, r.main_room
    FROM source_rows s JOIN roster r ON r.student_code = s.identifier
    WHERE p_source = 'students' AND s.valid_score
  ), matched AS (
    SELECT m.ord, m.id AS student_id, m.main_room, m.score, ls.id IS NOT NULL AS had_row,
      ls.score AS old_score, ls.updated_at AS old_updated_at,
      count(*) OVER (PARTITION BY m.id) > 1 AS duplicate_student,
      CASE WHEN ls.score = m.score THEN 'same' WHEN ls.score IS NULL THEN 'new'
           WHEN p_overwrite IS TRUE THEN 'replace' ELSE 'skip' END AS action
    FROM matched_roster m
    LEFT JOIN public.life_skill_scores ls ON ls.student_id = m.id AND ls.column_id = v_column
  ), row_counts AS (
    SELECT ord, count(*) AS matched, count(DISTINCT main_room) AS room_count, min(main_room) AS main_room,
      bool_or(duplicate_student) AS duplicate_student, min(old_score) AS old_min, max(old_score) AS old_max,
      count(*) FILTER (WHERE action = 'new') AS added, count(*) FILTER (WHERE action = 'replace') AS replaced,
      count(*) FILTER (WHERE action = 'same') AS unchanged, count(*) FILTER (WHERE action = 'skip') AS skipped
    FROM matched GROUP BY ord
  ), review AS (
    SELECT s.ord, left(s.identifier, 150) AS identifier, rc.main_room, s.score, rc.old_min, rc.old_max,
      coalesce(rc.matched, 0) AS matched, coalesce(rc.added, 0) AS added, coalesce(rc.replaced, 0) AS replaced,
      coalesce(rc.unchanged, 0) AS unchanged, coalesce(rc.skipped, 0) AS skipped,
      CASE WHEN s.identifier IS NULL OR s.identifier = '' THEN 'missing_identifier'
           WHEN s.valid_score IS NOT TRUE THEN 'invalid_score'
           WHEN rc.matched IS NULL THEN 'unmatched'
           WHEN rc.duplicate_student OR rc.room_count > 1 THEN 'duplicate' END AS problem
    FROM source_rows s LEFT JOIN row_counts rc USING (ord)
  )
  SELECT jsonb_build_object('max_score', v_max,
      'rows', coalesce((SELECT jsonb_agg(to_jsonb(r) ORDER BY r.problem NULLS LAST, r.ord) FROM review r), '[]'::jsonb),
      'blocked', (SELECT count(*) FROM review WHERE problem IS NOT NULL AND problem <> 'unmatched'),
      'unmatched', (SELECT count(*) FROM review WHERE problem = 'unmatched'),
      'added', (SELECT count(*) FROM matched WHERE action = 'new'),
      'replaced', (SELECT count(*) FROM matched WHERE action = 'replace'),
      'unchanged', (SELECT count(*) FROM matched WHERE action = 'same'),
      'skipped', (SELECT count(*) FROM matched WHERE action = 'skip')),
    coalesce((SELECT jsonb_agg(to_jsonb(m) ORDER BY student_id, ord) FROM matched m), '[]'::jsonb)
  INTO v_summary, v_plan;

  v_snapshot := md5(jsonb_build_array(v_column, p_source, p_period, p_overwrite, v_summary, v_plan)::text);
  IF p_expected_preview IS NULL THEN RETURN v_summary || jsonb_build_object('preview', v_snapshot); END IF;
  IF v_snapshot <> p_expected_preview THEN
    RAISE EXCEPTION 'คะแนนหรือทะเบียนเปลี่ยนแล้ว กรุณาตรวจตัวอย่างอีกครั้ง' USING ERRCODE = '40001';
  END IF;
  IF (v_summary->>'blocked')::integer > 0 THEN RAISE EXCEPTION 'มีรายการที่ต้องตรวจแก้ก่อนนำเข้า'; END IF;

  v_old_bulk_setting := current_setting('pp5.zerowaste_bulk_import', true);
  PERFORM set_config('pp5.zerowaste_bulk_import', 'on', true);
  SELECT id INTO v_teacher FROM public.teachers WHERE profile_id = p_actor ORDER BY id LIMIT 1;
  UPDATE public.life_skill_scores ls SET score = src.score, updated_by = v_teacher, updated_at = now()
  FROM jsonb_to_recordset(v_plan) AS src(student_id integer, score numeric, old_score numeric,
    old_updated_at timestamptz, had_row boolean, action text)
  WHERE ls.column_id = v_column AND ls.student_id = src.student_id AND src.had_row
    AND src.action IN ('new', 'replace')
    AND ls.score IS NOT DISTINCT FROM src.old_score AND ls.updated_at IS NOT DISTINCT FROM src.old_updated_at;
  GET DIAGNOSTICS v_updated = ROW_COUNT;
  INSERT INTO public.life_skill_scores(student_id, column_id, score, updated_by, updated_at)
  SELECT src.student_id, v_column, src.score, v_teacher, now()
  FROM jsonb_to_recordset(v_plan) AS src(student_id integer, score numeric, had_row boolean, action text)
  WHERE NOT src.had_row AND src.action = 'new'
  ORDER BY src.student_id
  ON CONFLICT (student_id, column_id) DO NOTHING;
  GET DIAGNOSTICS v_inserted = ROW_COUNT;
  IF v_updated + v_inserted <> (v_summary->>'added')::integer + (v_summary->>'replaced')::integer THEN
    RAISE EXCEPTION 'คะแนนถูกแก้ไขพร้อมกัน กรุณาตรวจตัวอย่างอีกครั้ง' USING ERRCODE = '40001';
  END IF;
  PERFORM set_config('pp5.zerowaste_bulk_import', coalesce(v_old_bulk_setting, 'off'), true);
  FOR v_class_id IN
    SELECT DISTINCT c.id FROM jsonb_to_recordset(v_plan) AS src(student_id integer, action text)
    JOIN public.class_students cs ON cs.student_id = src.student_id
    JOIN public.classes c ON c.id = cs.class_id
    JOIN public.life_skill_columns lc ON lc.id = v_column
      AND lc.category = 'สามัญ' AND lc.academic_year = c.academic_year AND lc.semester = c.semester
    WHERE src.action IN ('new', 'replace') AND btrim(coalesce(c.skill_group, '')) = 'ชีวิต'
      AND c.source_class_id IS NULL
    ORDER BY c.id
  LOOP
    PERFORM public._sync_life_skill_class(v_class_id);
  END LOOP;
  RETURN v_summary || jsonb_build_object('saved', v_updated + v_inserted);
END;
$$;

REVOKE EXECUTE ON FUNCTION public.import_zerowaste_cleanliness(uuid, integer, integer, text, text, numeric, jsonb, boolean, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.import_zerowaste_cleanliness(uuid, integer, integer, text, text, numeric, jsonb, boolean, text) TO service_role;

-- Bulk imports sync each affected class once. Ordinary edits keep immediate row-level sync.
CREATE OR REPLACE FUNCTION public._life_skill_score_changed()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $function$
DECLARE v_class_id integer; v_students integer[]; v_columns integer[];
BEGIN
  IF current_setting('pp5.zerowaste_bulk_import', true) = 'on'
     AND auth.role() = 'service_role' THEN RETURN NULL; END IF;
  IF TG_OP = 'INSERT' THEN
    v_students := ARRAY[NEW.student_id]; v_columns := ARRAY[NEW.column_id];
  ELSIF TG_OP = 'DELETE' THEN
    v_students := ARRAY[OLD.student_id]; v_columns := ARRAY[OLD.column_id];
  ELSE
    v_students := ARRAY[OLD.student_id, NEW.student_id]; v_columns := ARRAY[OLD.column_id, NEW.column_id];
  END IF;
  FOR v_class_id IN
    SELECT DISTINCT c.id FROM public.classes c
    JOIN public.class_students cs ON cs.class_id = c.id AND cs.student_id = ANY(v_students)
    JOIN public.life_skill_columns lc ON lc.id = ANY(v_columns)
      AND lc.category = 'สามัญ' AND lc.academic_year = c.academic_year AND lc.semester = c.semester
    WHERE btrim(coalesce(c.skill_group, '')) = 'ชีวิต' AND c.source_class_id IS NULL
    ORDER BY c.id
  LOOP
    IF TG_OP = 'UPDATE' AND OLD.student_id IS DISTINCT FROM NEW.student_id THEN
      PERFORM public._sync_life_skill_class(v_class_id, OLD.student_id);
    END IF;
    PERFORM public._sync_life_skill_class(v_class_id, v_students[array_length(v_students, 1)]);
  END LOOP;
  RETURN NULL;
END;
$function$;
