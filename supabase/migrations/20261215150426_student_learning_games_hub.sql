-- Shared school-wide question and mini-game library.

CREATE TABLE IF NOT EXISTS public.student_learning_games (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  game_key TEXT NOT NULL UNIQUE CHECK (game_key ~ '^[a-z0-9][a-z0-9_-]{1,47}$'),
  kind TEXT NOT NULL CHECK (kind IN ('match', 'sort', 'sequence', 'quiz', 'code')),
  title TEXT NOT NULL CHECK (char_length(btrim(title)) BETWEEN 1 AND 100),
  subtitle TEXT NOT NULL DEFAULT '' CHECK (char_length(subtitle) <= 180),
  icon_key TEXT NOT NULL DEFAULT 'spark',
  settings JSONB NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(settings) = 'object'),
  source_code TEXT CHECK (source_code IS NULL OR char_length(source_code) <= 50000),
  is_published BOOLEAN NOT NULL DEFAULT false,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  updated_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK ((kind = 'code') = (source_code IS NOT NULL))
);

CREATE TABLE IF NOT EXISTS public.student_learning_game_questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  game_id UUID NOT NULL REFERENCES public.student_learning_games(id) ON DELETE CASCADE,
  payload JSONB NOT NULL CHECK (jsonb_typeof(payload) = 'object' AND octet_length(payload::text) <= 20000),
  sort_order INTEGER NOT NULL DEFAULT 0 CHECK (sort_order >= 0),
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  updated_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS student_learning_game_questions_active_idx
  ON public.student_learning_game_questions (game_id, is_active, sort_order);

CREATE TABLE IF NOT EXISTS public.student_learning_game_audit (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  game_id UUID NOT NULL REFERENCES public.student_learning_games(id) ON DELETE CASCADE,
  question_id UUID,
  actor_profile_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  action TEXT NOT NULL CHECK (action IN ('created', 'updated', 'removed')),
  before_payload JSONB,
  after_payload JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.student_learning_games ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_learning_game_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_learning_game_audit ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.student_learning_games, public.student_learning_game_questions, public.student_learning_game_audit FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON public.student_learning_games TO authenticated;
GRANT SELECT, INSERT, UPDATE ON public.student_learning_game_questions TO authenticated;
GRANT SELECT ON public.student_learning_game_audit TO authenticated;

CREATE POLICY student_learning_games_read ON public.student_learning_games
  FOR SELECT TO authenticated
  USING (
    public.get_user_role() IN ('admin', 'teacher')
    OR (public.get_user_role() = 'student' AND is_active AND is_published)
  );

CREATE POLICY student_learning_games_teacher_insert ON public.student_learning_games
  FOR INSERT TO authenticated
  WITH CHECK (public.get_user_role() IN ('admin', 'teacher'));

CREATE POLICY student_learning_games_teacher_update ON public.student_learning_games
  FOR UPDATE TO authenticated
  USING (public.get_user_role() IN ('admin', 'teacher'))
  WITH CHECK (public.get_user_role() IN ('admin', 'teacher'));

CREATE POLICY student_learning_game_questions_read ON public.student_learning_game_questions
  FOR SELECT TO authenticated
  USING (
    public.get_user_role() IN ('admin', 'teacher')
    OR (
      public.get_user_role() = 'student' AND is_active
      AND EXISTS (
        SELECT 1 FROM public.student_learning_games g
        WHERE g.id = game_id AND g.is_active AND g.is_published
      )
    )
  );

CREATE POLICY student_learning_game_questions_teacher_insert ON public.student_learning_game_questions
  FOR INSERT TO authenticated
  WITH CHECK (
    public.get_user_role() IN ('admin', 'teacher')
    AND EXISTS (SELECT 1 FROM public.student_learning_games g WHERE g.id = game_id)
  );

CREATE POLICY student_learning_game_questions_teacher_update ON public.student_learning_game_questions
  FOR UPDATE TO authenticated
  USING (public.get_user_role() IN ('admin', 'teacher'))
  WITH CHECK (public.get_user_role() IN ('admin', 'teacher'));

CREATE POLICY student_learning_game_audit_teacher_read ON public.student_learning_game_audit
  FOR SELECT TO authenticated
  USING (public.get_user_role() IN ('admin', 'teacher'));

CREATE OR REPLACE FUNCTION public._student_learning_game_stamp_and_audit()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_actor UUID := auth.uid();
  v_game_id UUID;
  v_action TEXT;
BEGIN
  IF TG_TABLE_NAME = 'student_learning_games' THEN
    IF TG_OP = 'INSERT' THEN
      NEW.created_by := v_actor;
    ELSE
      NEW.created_by := OLD.created_by;
      NEW.created_at := OLD.created_at;
    END IF;
    NEW.updated_by := v_actor;
    NEW.updated_at := now();
    RETURN NEW;
  END IF;

  IF TG_OP = 'INSERT' THEN
    NEW.created_by := v_actor;
  ELSE
    NEW.created_by := OLD.created_by;
    NEW.created_at := OLD.created_at;
  END IF;
  NEW.updated_by := v_actor;
  NEW.updated_at := now();
  v_game_id := NEW.game_id;
  v_action := CASE
    WHEN TG_OP = 'INSERT' THEN 'created'
    WHEN OLD.is_active AND NOT NEW.is_active THEN 'removed'
    ELSE 'updated'
  END;
  INSERT INTO public.student_learning_game_audit (game_id, question_id, actor_profile_id, action, before_payload, after_payload)
  VALUES (
    v_game_id, NEW.id, v_actor, v_action,
    CASE WHEN TG_OP = 'INSERT' THEN NULL ELSE jsonb_build_object('payload', OLD.payload, 'is_active', OLD.is_active) END,
    jsonb_build_object('payload', NEW.payload, 'is_active', NEW.is_active)
  );
  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public._student_learning_game_stamp_and_audit() FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public._student_learning_game_audit_game_changes()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_action TEXT;
BEGIN
  v_action := CASE
    WHEN TG_OP = 'INSERT' THEN 'created'
    WHEN OLD.is_active AND NOT NEW.is_active THEN 'removed'
    ELSE 'updated'
  END;
  INSERT INTO public.student_learning_game_audit (game_id, actor_profile_id, action, before_payload, after_payload)
  VALUES (
    NEW.id, auth.uid(), v_action,
    CASE WHEN TG_OP = 'INSERT' THEN NULL ELSE jsonb_build_object('title', OLD.title, 'subtitle', OLD.subtitle, 'kind', OLD.kind, 'settings', OLD.settings, 'source_code', OLD.source_code, 'is_published', OLD.is_published, 'is_active', OLD.is_active) END,
    jsonb_build_object('title', NEW.title, 'subtitle', NEW.subtitle, 'kind', NEW.kind, 'settings', NEW.settings, 'source_code', NEW.source_code, 'is_published', NEW.is_published, 'is_active', NEW.is_active)
  );
  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public._student_learning_game_audit_game_changes() FROM PUBLIC, anon, authenticated;

INSERT INTO public.student_learning_games (game_key, kind, title, subtitle, icon_key, settings, is_published)
VALUES
  ('match', 'match', 'จับคู่คำศัพท์อังกฤษ', 'จับคู่คำกับความหมายให้ครบ', 'match', '{"minutes":"3–5 นาที"}'::jsonb, true),
  ('sort', 'sort', 'นักสืบจัดหมวด', 'สังเกตสิ่งรอบตัว แล้วแยกให้อยู่กลุ่มที่ถูก', 'sort', '{"minutes":"2–4 นาที","categories":["สัตว์","พืช","สิ่งมีชีวิตอื่น","สิ่งไม่มีชีวิต"]}'::jsonb, true),
  ('sequence', 'sequence', 'เรียงลำดับวัฏจักรน้ำ', 'เรียงเหตุการณ์ให้เป็นวงจรที่ถูกต้อง', 'sequence', '{"minutes":"2–4 นาที","summary":"น้ำระเหย กลั่นตัวเป็นเมฆ ตกลงมาเป็นฝน แล้วไหลกลับไปสะสมในแหล่งน้ำ ก่อนเริ่มหมุนเวียนอีกครั้ง"}'::jsonb, true),
  ('quiz', 'quiz', 'ภารกิจสมองไว', 'ตอบคำถามสั้น ๆ พร้อมอ่านเหตุผลหลังตอบ', 'quiz', '{"minutes":"3–5 นาที","bonus_enabled":true,"instant_feedback_bonus":true}'::jsonb, true)
ON CONFLICT (game_key) DO NOTHING;

INSERT INTO public.student_learning_game_questions (game_id, payload, sort_order)
SELECT g.id, q.payload, q.sort_order
FROM public.student_learning_games g
CROSS JOIN LATERAL (VALUES
  ('match', '{"left":"learn","right":"เรียนรู้"}'::jsonb, 1),
  ('match', '{"left":"question","right":"คำถาม"}'::jsonb, 2),
  ('match', '{"left":"answer","right":"คำตอบ"}'::jsonb, 3),
  ('match', '{"left":"friend","right":"เพื่อน"}'::jsonb, 4),
  ('match', '{"left":"water","right":"น้ำ"}'::jsonb, 5),
  ('match', '{"left":"school","right":"โรงเรียน"}'::jsonb, 6),
  ('match', '{"left":"book","right":"หนังสือ"}'::jsonb, 7),
  ('match', '{"left":"plant","right":"พืช"}'::jsonb, 8),
  ('sort', '{"label":"ผีเสื้อ","category":"สัตว์","explain":"ผีเสื้อเป็นสัตว์และมีวงจรชีวิตของตัวเอง"}'::jsonb, 1),
  ('sort', '{"label":"ต้นมะม่วง","category":"พืช","explain":"ต้นมะม่วงเป็นพืช สร้างอาหารด้วยแสงได้"}'::jsonb, 2),
  ('sort', '{"label":"ก้อนหิน","category":"สิ่งไม่มีชีวิต","explain":"ก้อนหินไม่ใช่สิ่งมีชีวิตและไม่เจริญเติบโตเอง"}'::jsonb, 3),
  ('sort', '{"label":"เห็ด","category":"สิ่งมีชีวิตอื่น","explain":"เห็ดเป็นสิ่งมีชีวิต แต่จัดอยู่ในกลุ่มรา ไม่ใช่พืช"}'::jsonb, 4),
  ('sort', '{"label":"แมว","category":"สัตว์","explain":"แมวเป็นสัตว์"}'::jsonb, 5),
  ('sort', '{"label":"ดินสอ","category":"สิ่งไม่มีชีวิต","explain":"ดินสอไม่ได้มีชีวิต"}'::jsonb, 6),
  ('sort', '{"label":"ต้นกล้วย","category":"พืช","explain":"ต้นกล้วยเป็นพืช"}'::jsonb, 7),
  ('sort', '{"label":"ปลา","category":"สัตว์","explain":"ปลาเป็นสัตว์ที่อาศัยอยู่ในน้ำ"}'::jsonb, 8),
  ('sort', '{"label":"เมฆ","category":"สิ่งไม่มีชีวิต","explain":"เมฆไม่ใช่สิ่งมีชีวิต แม้จะเปลี่ยนรูปร่างได้"}'::jsonb, 9),
  ('sequence', '{"label":"ดวงอาทิตย์ทำให้น้ำระเหยเป็นไอน้ำ","order":0}'::jsonb, 1),
  ('sequence', '{"label":"ไอน้ำเย็นตัวและรวมกันเป็นเมฆ","order":1}'::jsonb, 2),
  ('sequence', '{"label":"หยดน้ำตกลงมาเป็นฝน","order":2}'::jsonb, 3),
  ('sequence', '{"label":"น้ำไหลรวมในแม่น้ำ ทะเลสาบ และทะเล","order":3}'::jsonb, 4),
  ('quiz', '{"q":"ถ้าต้นไม้ได้รับแสง น้ำ และอากาศเพียงพอ สิ่งใดช่วยให้ต้นไม้สร้างอาหารได้?","choices":["แสงอาทิตย์","เสียงดัง","ลมแรง"],"answer":0,"explain":"พืชใช้พลังงานจากแสงในการสังเคราะห์ด้วยแสง","hint":"พืชใช้พลังงานจากสิ่งที่ส่องสว่าง"}'::jsonb, 1),
  ('quiz', '{"q":"รูปแบบตัวเลข 2, 4, 6, 8 ถัดไปคืออะไร?","choices":["9","10","12"],"answer":1,"explain":"แต่ละจำนวนเพิ่มขึ้นครั้งละ 2","hint":"ลองดูว่าตัวเลขเพิ่มขึ้นเท่าไรทุกครั้ง"}'::jsonb, 2),
  ('quiz', '{"q":"ข้อใดเป็นการใช้ข้อมูลอย่างรอบคอบ?","choices":["เชื่อทันทีเมื่อเห็นยอดแชร์มาก","ตรวจสอบที่มาและเทียบหลายแหล่ง","ส่งต่อก่อนอ่าน"],"answer":1,"explain":"การตรวจสอบที่มาและเปรียบเทียบข้อมูลช่วยลดความเข้าใจผิด","hint":"ก่อนเชื่อ ให้ตรวจที่มาและมองหาอีกแหล่งหนึ่ง"}'::jsonb, 3),
  ('quiz', '{"q":"น้ำแข็งวางไว้ในห้องอุ่นแล้วกลายเป็นน้ำ เรียกการเปลี่ยนสถานะนี้ว่าอะไร?","choices":["การแข็งตัว","การหลอมเหลว","การควบแน่น"],"answer":1,"explain":"ของแข็งเปลี่ยนเป็นของเหลวเรียกว่าการหลอมเหลว","hint":"ของแข็งกำลังเปลี่ยนเป็นของเหลว"}'::jsonb, 4),
  ('quiz', '{"q":"ถ้ามีส้ม 12 ผล แบ่งให้เพื่อน 3 คนเท่า ๆ กัน แต่ละคนได้กี่ผล?","choices":["3","4","9"],"answer":1,"explain":"12 ÷ 3 = 4 ผลต่อคน","hint":"แบ่งจำนวนทั้งหมดออกเป็น 3 กลุ่มเท่ากัน"}'::jsonb, 5)
) AS q(game_key, payload, sort_order)
WHERE g.game_key = q.game_key
  AND NOT EXISTS (SELECT 1 FROM public.student_learning_game_questions existing WHERE existing.game_id = g.id);

CREATE TRIGGER student_learning_games_stamp
  BEFORE INSERT OR UPDATE ON public.student_learning_games
  FOR EACH ROW EXECUTE FUNCTION public._student_learning_game_stamp_and_audit();

CREATE TRIGGER student_learning_game_questions_stamp_audit
  BEFORE INSERT OR UPDATE ON public.student_learning_game_questions
  FOR EACH ROW EXECUTE FUNCTION public._student_learning_game_stamp_and_audit();

CREATE TRIGGER student_learning_games_audit
  AFTER INSERT OR UPDATE ON public.student_learning_games
  FOR EACH ROW EXECUTE FUNCTION public._student_learning_game_audit_game_changes();
