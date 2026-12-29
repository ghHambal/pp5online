ALTER TABLE public.life_skill_columns
  ADD COLUMN show_to_students boolean NOT NULL DEFAULT true;

CREATE FUNCTION public.sync_life_skill_cleanliness_max_score()
RETURNS trigger
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
DECLARE
  v_sheet_column text;
BEGIN
  IF NEW.max_score IS NULL OR NEW.max_score NOT BETWEEN 1 AND 100 THEN
    RAISE EXCEPTION 'คะแนนเต็มความสะอาดต้องเป็นจำนวนเต็ม 1–100' USING ERRCODE = '23514';
  END IF;

  IF NEW.max_score < OLD.max_score AND EXISTS (
    SELECT 1 FROM public.life_skill_scores
    WHERE column_id = OLD.id AND score > NEW.max_score
  ) THEN
    RAISE EXCEPTION 'ลดคะแนนเต็มไม่ได้ เพราะมีคะแนนความสะอาดที่บันทึกไว้สูงกว่าค่าที่ระบุ'
      USING ERRCODE = '23514';
  END IF;

  -- Match the existing central gradebook slots and leave teacher-created columns alone.
  SELECT slots.sheet_column INTO v_sheet_column
  FROM (
    SELECT id, (ARRAY['EH', 'EI', 'EJ'])[(row_number() OVER (ORDER BY sort_order, id))::int] AS sheet_column
    FROM public.life_skill_columns
    WHERE category = OLD.category AND academic_year = OLD.academic_year AND semester = OLD.semester
    ORDER BY sort_order, id LIMIT 3
  ) slots
  WHERE slots.id = OLD.id;

  IF v_sheet_column IS NOT NULL THEN
    UPDATE public.class_score_columns col
    SET max_score = NEW.max_score
    FROM public.classes cls
    WHERE cls.id = col.class_id
      AND cls.academic_year = OLD.academic_year AND cls.semester = OLD.semester
      AND btrim(cls.skill_group) IN ('ชีวิต', 'ทักษะชีวิต') AND cls.source_class_id IS NULL
      AND col.assignment_name = OLD.name AND col.sheet_column = v_sheet_column
      AND col.max_score IS DISTINCT FROM NEW.max_score;
  END IF;
  RETURN NEW;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.sync_life_skill_cleanliness_max_score() FROM PUBLIC, anon, authenticated;

CREATE TRIGGER sync_life_skill_cleanliness_max_score
AFTER UPDATE OF max_score ON public.life_skill_columns
FOR EACH ROW
WHEN (OLD.category = 'สามัญ' AND OLD.name = 'ความสะอาด' AND OLD.max_score IS DISTINCT FROM NEW.max_score)
EXECUTE FUNCTION public.sync_life_skill_cleanliness_max_score();

CREATE SCHEMA IF NOT EXISTS private;
GRANT USAGE ON SCHEMA private TO authenticated;

CREATE FUNCTION private.save_life_skill_cleanliness_settings(
  p_column_id integer, p_max_score integer, p_show_to_students boolean,
  p_expected_max_score integer, p_expected_show_to_students boolean
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_settings jsonb;
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND (role = 'admin' OR is_also_admin IS TRUE)
  ) THEN
    RAISE EXCEPTION 'บัญชีนี้ไม่มีสิทธิ์จัดการคะแนนความสะอาด' USING ERRCODE = '42501';
  END IF;

  UPDATE public.life_skill_columns col
  SET max_score = p_max_score, show_to_students = p_show_to_students
  WHERE col.id = p_column_id AND col.category = 'สามัญ' AND col.name = 'ความสะอาด'
    AND col.max_score IS NOT DISTINCT FROM p_expected_max_score
    AND col.show_to_students = p_expected_show_to_students
  RETURNING jsonb_build_object('max_score', col.max_score, 'show_to_students', col.show_to_students)
  INTO v_settings;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'การตั้งค่ามีการเปลี่ยนแปลง กรุณาเปิดหน้านี้ใหม่เพื่อดูค่าล่าสุด';
  END IF;
  RETURN v_settings;
END;
$$;

CREATE FUNCTION public.save_life_skill_cleanliness_settings(
  p_column_id integer, p_max_score integer, p_show_to_students boolean,
  p_expected_max_score integer, p_expected_show_to_students boolean
)
RETURNS jsonb
LANGUAGE sql
SECURITY INVOKER
SET search_path = ''
AS $$
  SELECT private.save_life_skill_cleanliness_settings(
    p_column_id, p_max_score, p_show_to_students, p_expected_max_score, p_expected_show_to_students
  );
$$;

REVOKE EXECUTE ON FUNCTION private.save_life_skill_cleanliness_settings(integer, integer, boolean, integer, boolean) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.save_life_skill_cleanliness_settings(integer, integer, boolean, integer, boolean) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION private.save_life_skill_cleanliness_settings(integer, integer, boolean, integer, boolean) TO authenticated;
GRANT EXECUTE ON FUNCTION public.save_life_skill_cleanliness_settings(integer, integer, boolean, integer, boolean) TO authenticated;
