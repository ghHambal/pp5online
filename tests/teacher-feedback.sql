\set ON_ERROR_STOP on

-- Minimal baseline tables & mock auth for local PostgreSQL 18 testing only.
CREATE EXTENSION IF NOT EXISTS pgcrypto;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'anon') THEN CREATE ROLE anon; END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'authenticated') THEN CREATE ROLE authenticated; END IF;
END $$;

CREATE SCHEMA IF NOT EXISTS auth;
CREATE OR REPLACE FUNCTION auth.uid()
RETURNS uuid LANGUAGE sql STABLE AS $$
  SELECT nullif(current_setting('request.jwt.claim.sub', true), '')::uuid;
$$;
GRANT USAGE ON SCHEMA auth TO anon, authenticated;
GRANT EXECUTE ON FUNCTION auth.uid() TO anon, authenticated;

CREATE TABLE public.profiles (
  id uuid PRIMARY KEY,
  role text NOT NULL DEFAULT 'teacher',
  is_also_admin boolean NOT NULL DEFAULT false
);

CREATE TABLE public.system_config (
  key text PRIMARY KEY,
  value text
);
INSERT INTO public.system_config(key, value) VALUES
  ('academicYear', '2569'),
  ('semester', '2');

CREATE TABLE public.departments (
  id serial PRIMARY KEY,
  dept_code text UNIQUE NOT NULL,
  dept_name text NOT NULL
);

CREATE TABLE public.teachers (
  id serial PRIMARY KEY,
  teacher_code text UNIQUE NOT NULL,
  username text,
  login_email text,
  full_name text NOT NULL,
  phone text,
  image_url text,
  dept text,
  subject_group text,
  skill_group text,
  staff_type text,
  category text,
  position text,
  positions text[],
  profile_id uuid REFERENCES public.profiles(id) ON DELETE SET NULL
);

CREATE TABLE public.students (
  id serial PRIMARY KEY,
  student_code text UNIQUE NOT NULL,
  full_name text NOT NULL,
  main_room text,
  is_active boolean NOT NULL DEFAULT true,
  profile_id uuid REFERENCES public.profiles(id) ON DELETE SET NULL
);

CREATE TABLE public.master_subjects (
  id serial PRIMARY KEY,
  subject_code text NOT NULL,
  subject_name text NOT NULL,
  teacher_id integer REFERENCES public.teachers(id) ON DELETE SET NULL
);

CREATE TABLE public.classes (
  id serial PRIMARY KEY,
  course_id integer REFERENCES public.master_subjects(id) ON DELETE SET NULL,
  class_name text NOT NULL,
  academic_year integer NOT NULL,
  semester integer NOT NULL
);

CREATE TABLE public.class_students (
  id serial PRIMARY KEY,
  class_id integer NOT NULL REFERENCES public.classes(id) ON DELETE CASCADE,
  student_id integer NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  UNIQUE (class_id, student_id)
);

-- Load target migration
\ir ../supabase/migrations/20261230101500_teacher_feedback_system.sql

-- Seed users
INSERT INTO public.profiles(id, role, is_also_admin) VALUES
  ('00000000-0000-0000-0000-000000000001', 'admin', true),     -- admin who is also teacher #1
  ('00000000-0000-0000-0000-000000000002', 'teacher', false),  -- teacher #2 (will be granted manager)
  ('00000000-0000-0000-0000-000000000003', 'teacher', false),  -- teacher #3 (regular subject teacher)
  ('00000000-0000-0000-0000-000000000011', 'student', false),  -- student S001 (pilot test)
  ('00000000-0000-0000-0000-000000000012', 'student', false),  -- student S002 (general)
  ('00000000-0000-0000-0000-000000000013', 'student', false);  -- student S003 (general)

INSERT INTO public.departments(dept_code, dept_name) VALUES
  ('MATH', 'กลุ่มสาระคณิตศาสตร์'),
  ('THAI', 'กลุ่มสาระภาษาไทย'),
  ('SCI',  'กลุ่มสาระวิทยาศาสตร์');

INSERT INTO public.teachers(id, teacher_code, username, login_email, full_name, phone, dept, subject_group, skill_group, staff_type, category, position, positions, profile_id) VALUES
  (1, 'T1001', 'kruhambal', 'hambal@school.test', 'ครูแอดมิน สมชาย', '0811111111', 'MATH', 'ACDM', 'สามัญ', 'แอดมิน', 'สามัญ', 'admin', ARRAY['admin'], '00000000-0000-0000-0000-000000000001'),
  (2, 'T1002', 'krupong',   'pong@school.test',   'ครูผู้รับผิดชอบ มานะ', '0822222222', 'THAI', 'ACDM', 'สามัญ', 'ครู', 'สามัญ', 'discipline', ARRAY['discipline','advisor'], '00000000-0000-0000-0000-000000000002'),
  (3, 'T1003', 'kruwipa',   'wipa@school.test',   'ครูวิภา ใจดี', '0833333333', 'SCI', 'ACDM', 'สามัญ', 'ครู', 'สามัญ', 'teacher', ARRAY['teacher'], '00000000-0000-0000-0000-000000000003'),
  (4, 'T1004', 'krunoacc',  NULL,                 'ครูไม่มีบัญชี ทดสอบ', '0844444444', 'SCI', 'ACDM', 'สามัญ', 'ครู', 'สามัญ', 'teacher', ARRAY['teacher'], NULL);

INSERT INTO public.students(id, student_code, full_name, main_room, is_active, profile_id) VALUES
  (1, '69001', 'ด.ช. ทดสอบ หนึ่ง', 'ม.3/1', true, '00000000-0000-0000-0000-000000000011'),
  (2, '69002', 'ด.ญ. นักเรียน สอง', 'ม.3/1', true, '00000000-0000-0000-0000-000000000012'),
  (3, '69003', 'ด.ช. นักเรียน สาม', 'ม.3/1', true, '00000000-0000-0000-0000-000000000013');

INSERT INTO public.master_subjects(id, subject_code, subject_name, teacher_id) VALUES
  (1, 'ค23101', 'คณิตศาสตร์', 1),
  (2, 'ท23101', 'ภาษาไทย', 2),
  (3, 'ว23101', 'วิทยาศาสตร์', 3);

INSERT INTO public.classes(id, course_id, class_name, academic_year, semester) VALUES
  (1, 1, 'ม.3/1', 2569, 2),
  (2, 2, 'ม.3/1', 2569, 2),
  (3, 3, 'ม.3/1', 2569, 2);

INSERT INTO public.class_students(class_id, student_id) VALUES
  (1,1),(2,1),(3,1),
  (1,2),(2,2),(3,2),
  (1,3),(2,3),(3,3);

-- Helpers
CREATE FUNCTION pg_temp.set_user(p_uid text) RETURNS void LANGUAGE sql AS $$
  SELECT set_config('request.jwt.claim.sub', p_uid, false);
$$;

CREATE FUNCTION pg_temp.assert_true(p_cond boolean, p_msg text) RETURNS void LANGUAGE plpgsql AS $$
BEGIN
  IF p_cond IS DISTINCT FROM true THEN
    RAISE EXCEPTION 'ASSERT FAILED: %', p_msg;
  END IF;
END $$;

CREATE FUNCTION pg_temp.assert_err(p_sql text, p_expected text, p_msg text) RETURNS void LANGUAGE plpgsql AS $$
BEGIN
  EXECUTE p_sql;
  RAISE EXCEPTION 'ASSERT ERR FAILED (%): expected % but succeeded', p_msg, p_expected;
EXCEPTION WHEN OTHERS THEN
  IF SQLERRM NOT LIKE '%' || p_expected || '%' THEN
    RAISE EXCEPTION 'ASSERT ERR FAILED (%): expected %, got %', p_msg, p_expected, SQLERRM;
  END IF;
END $$;

SET ROLE authenticated;

-- 1. Initially student_button_visible = false -> student cannot see or submit
SELECT pg_temp.set_user('00000000-0000-0000-0000-000000000011');
SELECT pg_temp.assert_true((public.tfb_my_access() ->> 'student_visible')::boolean = false, 'default student_visible must be false');
SELECT pg_temp.assert_err($$SELECT public.tfb_student_home()$$, 'TFB_CLOSED', 'home closed when hidden');
SELECT pg_temp.assert_err($$SELECT public.tfb_submit_evaluation(3, '{}'::jsonb, 'ดีมาก')$$, 'TFB_EVALUATION_CLOSED', 'eval closed when hidden');
SELECT pg_temp.assert_err($$SELECT public.tfb_submit_complaint(3, 'teaching_time', 'ครูเข้าสอนช้ามากทุกคาบเลยครับ', 'confidential', false)$$, 'TFB_COMPLAINT_CLOSED', 'complaint closed when hidden');

-- 2. Admin saves settings with pilot student 69001 and min_report_responses = 2
SELECT pg_temp.set_user('00000000-0000-0000-0000-000000000001');
DO $$
DECLARE v_res jsonb;
BEGIN
  v_res := public.tfb_admin_save_settings(false, true, true, ARRAY['69001', ' 69001 ', '99999'], 2);
  PERFORM pg_temp.assert_true(jsonb_array_length(v_res -> 'test_students') = 2, 'deduplicate test student codes');
  PERFORM pg_temp.assert_true((v_res -> 'test_students' -> 0 ->> 'found')::boolean = true, '69001 found');
  PERFORM pg_temp.assert_true((v_res -> 'test_students' -> 0 ->> 'has_account')::boolean = true, '69001 has account');
  PERFORM pg_temp.assert_true((v_res -> 'test_students' -> 1 ->> 'found')::boolean = false, '99999 not found');
END $$;

-- 2b. General student S002 still cannot access; pilot student S001 can
SELECT pg_temp.set_user('00000000-0000-0000-0000-000000000012');
SELECT pg_temp.assert_true((public.tfb_my_access() ->> 'student_visible')::boolean = false, 'general student still hidden');

SELECT pg_temp.set_user('00000000-0000-0000-0000-000000000011');
SELECT pg_temp.assert_true((public.tfb_my_access() ->> 'student_visible')::boolean = true, 'pilot student visible');
SELECT pg_temp.assert_true((public.tfb_my_access() ->> 'is_test_student')::boolean = true, 'pilot student flag true');

DO $$
DECLARE
  v_home jsonb;
  v_q1 text;
  v_q2 text;
  v_c_conf jsonb;
  v_c_anon jsonb;
  v_c_admin jsonb;
  v_c_mgr jsonb;
BEGIN
  v_home := public.tfb_student_home();
  PERFORM pg_temp.assert_true(jsonb_array_length(v_home -> 'classes') = 3, 'student sees 3 classes');
  PERFORM pg_temp.assert_true(jsonb_array_length(v_home -> 'questions') = 4, 'student sees 4 default questions');
  v_q1 := v_home -> 'questions' -> 0 ->> 'id';
  v_q2 := v_home -> 'questions' -> 1 ->> 'id';

  -- Submit 1 evaluation for science (teacher 3)
  PERFORM public.tfb_submit_evaluation(3, jsonb_build_object(v_q1, 5, v_q2, 4), 'สอนเข้าใจดีมาก');

  -- Submit confidential complaint against teacher 3
  v_c_conf := public.tfb_submit_complaint(3, 'teaching_time', 'ครูเข้าสอนช้าประมาณ 15 นาทีในวันจันทร์', 'confidential', true);
  PERFORM pg_temp.assert_true((v_c_conf ->> 'ticket_code') LIKE 'TFB-%', 'ticket code format');

  -- Submit anonymous complaint against teacher 3
  v_c_anon := public.tfb_submit_complaint(3, 'teaching_grading', 'อยากให้แจ้งเกณฑ์การให้คะแนนล่วงหน้ามากขึ้นครับ', 'anonymous', false);

  -- Submit complaint against teacher 1 (the admin) and teacher 2 (the delegated manager)
  v_c_admin := public.tfb_submit_complaint(1, 'other', 'ทดสอบเรื่องร้องเรียนที่ครูผู้สอนเป็นแอดมินเองครับ', 'confidential', false);
  v_c_mgr := public.tfb_submit_complaint(2, 'treatment', 'ทดสอบเรื่องร้องเรียนที่ครูผู้สอนเป็นผู้รับผิดชอบเอง', 'confidential', false);
END $$;

-- 3. Evaluation threshold: 1 response < min_report_responses (2) => hidden
SELECT pg_temp.set_user('00000000-0000-0000-0000-000000000001');
DO $$
DECLARE
  v_sum jsonb;
  v_cls jsonb;
  v_cmt jsonb;
BEGIN
  v_sum := public.tfb_evaluation_summary(2569, 2);
  SELECT elem INTO v_cls FROM jsonb_array_elements(v_sum -> 'classes') elem WHERE (elem ->> 'class_id')::int = 3;
  PERFORM pg_temp.assert_true((v_cls ->> 'responses')::int = 1, 'class 3 has 1 response');
  PERFORM pg_temp.assert_true((v_cls ->> 'visible')::boolean = false, 'class 3 hidden below threshold');
  PERFORM pg_temp.assert_true(v_cls -> 'scores' = 'null'::jsonb, 'scores suppressed below threshold');
  PERFORM pg_temp.assert_true(v_cls -> 'overall' = 'null'::jsonb, 'overall suppressed below threshold');

  v_cmt := public.tfb_evaluation_comments(3, NULL, 2569, 2);
  PERFORM pg_temp.assert_true((v_cmt ->> 'visible')::boolean = false, 'comments hidden below threshold');
  PERFORM pg_temp.assert_true(jsonb_array_length(v_cmt -> 'comments') = 0, 'comments empty below threshold');
END $$;

-- Enable globally so S002 can also submit evaluation to hit threshold = 2
SELECT public.tfb_admin_save_settings(true, true, true, ARRAY['69001'], 2);
SELECT pg_temp.set_user('00000000-0000-0000-0000-000000000012');
DO $$
DECLARE v_home jsonb; v_q1 text; v_q2 text;
BEGIN
  v_home := public.tfb_student_home();
  v_q1 := v_home -> 'questions' -> 0 ->> 'id';
  v_q2 := v_home -> 'questions' -> 1 ->> 'id';
  PERFORM public.tfb_submit_evaluation(3, jsonb_build_object(v_q1, 3, v_q2, 4), 'ดีครับ แต่เร็วไปนิด');
END $$;

-- Now threshold = 2 is reached => visible, average q1=4, q2=4, overall=4, no student_id leaked
SELECT pg_temp.set_user('00000000-0000-0000-0000-000000000001');
DO $$
DECLARE v_sum jsonb; v_cls jsonb; v_cmt jsonb;
BEGIN
  v_sum := public.tfb_evaluation_summary(2569, 2);
  SELECT elem INTO v_cls FROM jsonb_array_elements(v_sum -> 'classes') elem WHERE (elem ->> 'class_id')::int = 3;
  PERFORM pg_temp.assert_true((v_cls ->> 'visible')::boolean = true, 'class 3 visible at threshold');
  PERFORM pg_temp.assert_true((v_cls ->> 'overall')::numeric = 4.00, 'overall avg is 4.00');

  v_cmt := public.tfb_evaluation_comments(3, NULL, 2569, 2);
  PERFORM pg_temp.assert_true((v_cmt ->> 'visible')::boolean = true, 'comments visible at threshold');
  PERFORM pg_temp.assert_true(jsonb_array_length(v_cmt -> 'comments') = 2, '2 comments returned');
  PERFORM pg_temp.assert_true(NOT (v_cmt -> 'comments' -> 0 ? 'student_id'), 'no student_id in comment');
  PERFORM pg_temp.assert_true(NOT (v_cmt -> 'comments' -> 0 ? 'full_name'), 'no full_name in comment');
END $$;

-- 4. Multi-token teacher search ("พิมพ์อะไรก็เจอ")
DO $$
DECLARE v_r jsonb;
BEGIN
  v_r := public.tfb_admin_search_teachers('วิทยาศาสตร์ 0833');
  PERFORM pg_temp.assert_true(jsonb_array_length(v_r) = 1 AND (v_r -> 0 ->> 'teacher_code') = 'T1003', 'search by dept_name + phone');
  v_r := public.tfb_admin_search_teachers('discipline มานะ');
  PERFORM pg_temp.assert_true(jsonb_array_length(v_r) = 1 AND (v_r -> 0 ->> 'teacher_code') = 'T1002', 'search by position + name');
  v_r := public.tfb_admin_search_teachers('krunoacc');
  PERFORM pg_temp.assert_true(jsonb_array_length(v_r) = 1 AND (v_r -> 0 ->> 'has_account')::boolean = false, 'search teacher without account');
END $$;

-- 5. Grant teacher #2 manager permission (cannot access admin endpoints)
SELECT public.tfb_admin_grant_manager('00000000-0000-0000-0000-000000000002', true, true);
SELECT pg_temp.assert_err($$SELECT public.tfb_admin_grant_manager((SELECT NULL::uuid), true, true)$$, 'TFB_TEACHER_ACCOUNT_REQUIRED', 'cannot grant without account');

SELECT pg_temp.set_user('00000000-0000-0000-0000-000000000002');
SELECT pg_temp.assert_true((public.tfb_my_access() ->> 'is_manager')::boolean = true, 'teacher 2 is manager');
SELECT pg_temp.assert_err($$SELECT public.tfb_admin_get_settings()$$, 'TFB_FORBIDDEN', 'manager cannot get admin settings');
SELECT pg_temp.assert_err($$SELECT public.tfb_admin_save_settings(false, true, true, '{}'::text[], 5)$$, 'TFB_FORBIDDEN', 'manager cannot save admin settings');
SELECT pg_temp.assert_err($$SELECT public.tfb_admin_grant_manager('00000000-0000-0000-0000-000000000003', true, true)$$, 'TFB_FORBIDDEN', 'manager cannot grant others');

-- 6. Conflict of interest + 7. Anonymous protection
DO $$
DECLARE
  v_list jsonb;
  v_anon_id bigint;
  v_conf_id bigint;
  v_admin_case_id bigint;
  v_mgr_case_id bigint;
  v_detail jsonb;
  v_search_anon jsonb;
BEGIN
  v_list := public.tfb_complaint_list(NULL, NULL, 100);
  -- Manager (teacher #2) must NOT see complaint against teacher #2, must see the other 3
  PERFORM pg_temp.assert_true((v_list -> 'counts' ->> 'total')::int = 3, 'manager sees 3 non-conflicted complaints');
  PERFORM pg_temp.assert_true(NOT EXISTS (
    SELECT 1 FROM jsonb_array_elements(v_list -> 'items') e WHERE e ->> 'teacher_name' = 'ครูผู้รับผิดชอบ มานะ'
  ), 'manager cannot see own complaint in list');

  SELECT (e ->> 'id')::bigint INTO v_anon_id FROM jsonb_array_elements(v_list -> 'items') e WHERE e ->> 'privacy' = 'anonymous';
  SELECT (e ->> 'id')::bigint INTO v_conf_id FROM jsonb_array_elements(v_list -> 'items') e WHERE e ->> 'privacy' = 'confidential' AND e ->> 'teacher_name' = 'ครูวิภา ใจดี';
  SELECT (e ->> 'id')::bigint INTO v_admin_case_id FROM jsonb_array_elements(v_list -> 'items') e WHERE e ->> 'teacher_name' = 'ครูแอดมิน สมชาย';

  -- Anonymous complaint hides student info in list and detail and search
  v_detail := public.tfb_complaint_detail(v_anon_id);
  PERFORM pg_temp.assert_true(v_detail -> 'complaint' -> 'student' = 'null'::jsonb, 'anonymous hides student in detail');
  v_search_anon := public.tfb_complaint_list(NULL, '69001', 100);
  PERFORM pg_temp.assert_true(NOT EXISTS (
    SELECT 1 FROM jsonb_array_elements(v_search_anon -> 'items') e WHERE (e ->> 'id')::bigint = v_anon_id
  ), 'anonymous not searchable by student code');

  -- 8. Internal vs public updates
  PERFORM public.tfb_complaint_update(v_conf_id, 'reviewing', 'รับเรื่องและกำลังสอบถามข้อมูลเพิ่มเติม', false);
  PERFORM public.tfb_complaint_update(v_conf_id, NULL, 'โน้ตภายในสำหรับกรรมการเท่านั้น', true);
  PERFORM pg_temp.assert_true(jsonb_array_length((public.tfb_complaint_detail(v_conf_id)) -> 'updates') = 3, 'manager sees all 3 updates');

  -- Direct lookup/update on conflicted complaint must fail
  RESET ROLE;
  SELECT id INTO v_mgr_case_id FROM public.tfb_complaints WHERE teacher_id = 2 LIMIT 1;
  SET ROLE authenticated;
  PERFORM pg_temp.assert_err(format('SELECT public.tfb_complaint_detail(%s)', v_mgr_case_id), 'TFB_NOT_FOUND', 'manager detail blocked on self');
  PERFORM pg_temp.assert_err(format('SELECT public.tfb_complaint_update(%s, ''closed'', ''close self'', false)', v_mgr_case_id), 'TFB_NOT_FOUND', 'manager update blocked on self');
END $$;

-- Admin who is also teacher #1 must also NOT see complaint against teacher #1
SELECT pg_temp.set_user('00000000-0000-0000-0000-000000000001');
DO $$
DECLARE v_list jsonb; v_self_id bigint;
BEGIN
  v_list := public.tfb_complaint_list(NULL, NULL, 100);
  PERFORM pg_temp.assert_true((v_list -> 'counts' ->> 'total')::int = 3, 'admin-teacher sees 3 non-conflicted complaints');
  PERFORM pg_temp.assert_true(NOT EXISTS (
    SELECT 1 FROM jsonb_array_elements(v_list -> 'items') e WHERE e ->> 'teacher_name' = 'ครูแอดมิน สมชาย'
  ), 'admin-teacher cannot see own complaint');
  RESET ROLE;
  SELECT id INTO v_self_id FROM public.tfb_complaints WHERE teacher_id = 1 LIMIT 1;
  SET ROLE authenticated;
  PERFORM pg_temp.assert_err(format('SELECT public.tfb_complaint_detail(%s)', v_self_id), 'TFB_NOT_FOUND', 'admin-teacher detail blocked on self');
END $$;

-- Student sees only public updates (internal note hidden)
SELECT pg_temp.set_user('00000000-0000-0000-0000-000000000011');
DO $$
DECLARE v_home jsonb; v_c jsonb;
BEGIN
  v_home := public.tfb_student_home();
  SELECT elem INTO v_c FROM jsonb_array_elements(v_home -> 'complaints') elem WHERE elem ->> 'teacher_name' = 'ครูวิภา ใจดี' AND elem ->> 'privacy' = 'confidential';
  PERFORM pg_temp.assert_true((v_c ->> 'status') = 'reviewing', 'student sees updated status');
  PERFORM pg_temp.assert_true(jsonb_array_length(v_c -> 'updates') = 2, 'student sees only 2 public updates');
  PERFORM pg_temp.assert_true(NOT EXISTS (
    SELECT 1 FROM jsonb_array_elements(v_c -> 'updates') u WHERE u ->> 'message' LIKE '%โน้ตภายใน%'
  ), 'internal note hidden from student');
END $$;

-- 9. Revoke teacher #2 => access immediately lost
SELECT pg_temp.set_user('00000000-0000-0000-0000-000000000001');
SELECT public.tfb_admin_revoke_manager('00000000-0000-0000-0000-000000000002');
SELECT pg_temp.set_user('00000000-0000-0000-0000-000000000002');
SELECT pg_temp.assert_true((public.tfb_my_access() ->> 'is_manager')::boolean = false, 'revoked manager flag false');
SELECT pg_temp.assert_err($$SELECT public.tfb_evaluation_summary(2569, 2)$$, 'TFB_FORBIDDEN', 'revoked manager cannot view evals');
SELECT pg_temp.assert_err($$SELECT public.tfb_complaint_list(NULL, NULL, 100)$$, 'TFB_FORBIDDEN', 'revoked manager cannot view complaints');

SELECT 'ALL TEACHER FEEDBACK SQL TESTS PASSED' AS result;
