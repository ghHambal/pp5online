-- ระบบประเมินการสอนและร้องเรียนครูผู้สอน (Teacher feedback: evaluations + complaints)
-- ตารางทั้งหมดขึ้นต้นด้วย tfb_ และเปิด RLS โดยไม่มี policy ให้อ่าน/เขียนตรง
-- ทุกการเข้าถึงต้องผ่าน RPC security definer ด้านล่าง เพื่อบังคับกฎความเป็นส่วนตัว:
--   * ผลประเมินแสดงเป็นภาพรวมเมื่อมีผู้ตอบถึงเกณฑ์ขั้นต่ำเท่านั้น และไม่เปิดเผยตัวผู้ประเมิน
--   * เรื่องร้องเรียนเห็นได้เฉพาะแอดมิน/ผู้รับผิดชอบที่ได้รับสิทธิ์ และซ่อนจากครูผู้ถูกร้องเรียนเสมอ
--   * เรื่องแบบ "ไม่ระบุตัวตน" จะไม่ส่งชื่อผู้แจ้งออกไปให้ผู้รับผิดชอบ

-- ── ตาราง ───────────────────────────────────────────────────────────────────
create table if not exists public.tfb_settings (
  id smallint primary key default 1 check (id = 1),
  student_button_visible boolean not null default false,
  evaluation_enabled boolean not null default true,
  complaint_enabled boolean not null default true,
  test_student_codes text[] not null default '{}',
  min_report_responses integer not null default 5 check (min_report_responses between 1 and 50),
  updated_by uuid references public.profiles(id) on delete set null,
  updated_at timestamptz not null default now()
);
insert into public.tfb_settings(id) values (1) on conflict (id) do nothing;

create table if not exists public.tfb_managers (
  profile_id uuid primary key references public.profiles(id) on delete cascade,
  can_view_evaluations boolean not null default true,
  can_manage_complaints boolean not null default true,
  granted_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.tfb_questions (
  id bigint generated always as identity primary key,
  question_text text not null check (char_length(btrim(question_text)) between 3 and 300),
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

insert into public.tfb_questions(question_text, sort_order)
select q.question_text, q.sort_order
from (values
  ('ครูเข้าสอนใกล้เคียงเวลาเริ่มคาบตามตาราง', 10),
  ('ครูใช้เวลาเรียนสอนหรือทำกิจกรรมที่เกี่ยวกับบทเรียนอย่างเหมาะสม', 20),
  ('ครูสอนหรือจัดกิจกรรมจนครบเวลาเรียนตามตาราง', 30),
  ('ครูอธิบายบทเรียนเข้าใจง่ายและเปิดโอกาสให้ถาม', 40)
) as q(question_text, sort_order)
where not exists (select 1 from public.tfb_questions);

create table if not exists public.tfb_evaluations (
  id bigint generated always as identity primary key,
  student_id integer not null references public.students(id) on delete cascade,
  class_id integer not null references public.classes(id) on delete cascade,
  teacher_id integer references public.teachers(id) on delete set null,
  academic_year integer not null,
  semester integer not null,
  answers jsonb not null default '{}'::jsonb check (jsonb_typeof(answers) = 'object'),
  comment text check (comment is null or char_length(comment) <= 1000),
  submitted_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (student_id, class_id)
);
create index if not exists tfb_evaluations_term_class_idx on public.tfb_evaluations(academic_year, semester, class_id);

create table if not exists public.tfb_complaints (
  id bigint generated always as identity primary key,
  ticket_code text not null unique,
  student_id integer not null references public.students(id) on delete cascade,
  class_id integer references public.classes(id) on delete set null,
  teacher_id integer references public.teachers(id) on delete set null,
  academic_year integer,
  semester integer,
  topic text not null check (topic in ('teaching_time', 'teaching_grading', 'treatment', 'bullying', 'safety', 'other')),
  detail text not null check (char_length(btrim(detail)) between 10 and 3000),
  privacy text not null default 'confidential' check (privacy in ('confidential', 'anonymous')),
  is_urgent boolean not null default false,
  status text not null default 'received' check (status in ('received', 'reviewing', 'action_taken', 'closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  closed_at timestamptz
);
create index if not exists tfb_complaints_student_idx on public.tfb_complaints(student_id, created_at desc);
create index if not exists tfb_complaints_status_idx on public.tfb_complaints(status, is_urgent, created_at desc);

create table if not exists public.tfb_complaint_updates (
  id bigint generated always as identity primary key,
  complaint_id bigint not null references public.tfb_complaints(id) on delete cascade,
  status text check (status is null or status in ('received', 'reviewing', 'action_taken', 'closed')),
  message text check (message is null or char_length(message) <= 2000),
  is_internal boolean not null default false,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists tfb_complaint_updates_complaint_idx on public.tfb_complaint_updates(complaint_id, created_at);

alter table public.tfb_settings enable row level security;
alter table public.tfb_managers enable row level security;
alter table public.tfb_questions enable row level security;
alter table public.tfb_evaluations enable row level security;
alter table public.tfb_complaints enable row level security;
alter table public.tfb_complaint_updates enable row level security;

revoke all on public.tfb_settings, public.tfb_managers, public.tfb_questions,
  public.tfb_evaluations, public.tfb_complaints, public.tfb_complaint_updates from anon, authenticated;

comment on table public.tfb_settings is 'ตั้งค่าระบบประเมินการสอน/ร้องเรียน (แถวเดียว id=1) — แก้ผ่าน tfb_admin_save_settings เท่านั้น';
comment on table public.tfb_managers is 'ครูที่แอดมินมอบสิทธิ์ดูผลประเมินและ/หรือจัดการเรื่องร้องเรียน';
comment on table public.tfb_evaluations is 'คำตอบแบบประเมินการสอน 1 แถวต่อนักเรียนต่อห้องเรียน — อ่านได้เฉพาะภาพรวมผ่าน RPC';
comment on table public.tfb_complaints is 'เรื่องร้องเรียน/ขอความช่วยเหลือจากนักเรียน — ซ่อนจากครูผู้ถูกร้องเรียนเสมอ';

-- ── ฟังก์ชันช่วย ──────────────────────────────────────────────────────────────
create or replace function public.tfb_is_admin()
returns boolean language sql stable security definer set search_path = pg_catalog, public as $$
  select auth.uid() is not null and exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and (p.role = 'admin' or p.is_also_admin is true)
  );
$$;

create or replace function public.tfb_can(p_permission text)
returns boolean language sql stable security definer set search_path = pg_catalog, public as $$
  select public.tfb_is_admin() or exists (
    select 1 from public.tfb_managers m
    where m.profile_id = auth.uid()
      and case p_permission
        when 'evaluations' then m.can_view_evaluations
        when 'complaints' then m.can_manage_complaints
        else false
      end
  );
$$;

-- true เมื่อผู้ใช้ปัจจุบันคือครูผู้ถูกร้องเรียน (ใช้ซ่อนเรื่องจากตัวครูเอง แม้จะเป็นแอดมินก็ตาม)
create or replace function public.tfb_is_conflicted(p_teacher_id integer)
returns boolean language sql stable security definer set search_path = pg_catalog, public as $$
  select p_teacher_id is not null and exists (
    select 1 from public.teachers t where t.id = p_teacher_id and t.profile_id = auth.uid()
  );
$$;

create or replace function public.tfb_current_term(out academic_year integer, out semester integer)
returns record language sql stable security definer set search_path = pg_catalog, public as $$
  select
    coalesce((max(value) filter (where key = 'academicYear'))::integer, 2569),
    coalesce((max(value) filter (where key = 'semester'))::integer, 1)
  from public.system_config;
$$;

create or replace function public.tfb_my_access()
returns jsonb language plpgsql stable security definer set search_path = pg_catalog, public as $$
declare
  v_uid uuid := auth.uid();
  v_cfg public.tfb_settings%rowtype;
  v_mgr public.tfb_managers%rowtype;
  v_student_id integer;
  v_student_code text;
  v_admin boolean := false;
  v_is_test boolean := false;
  v_visible boolean := false;
  v_has_complaints boolean := false;
begin
  if v_uid is null then
    return jsonb_build_object('authenticated', false);
  end if;
  select * into v_cfg from public.tfb_settings where id = 1;
  v_admin := public.tfb_is_admin();
  select * into v_mgr from public.tfb_managers where profile_id = v_uid;
  select s.id, s.student_code into v_student_id, v_student_code
  from public.students s
  where s.profile_id = v_uid and s.is_active is true
  order by s.id limit 1;

  if v_student_id is not null then
    v_is_test := v_student_code = any(coalesce(v_cfg.test_student_codes, '{}'::text[]));
    v_visible := (coalesce(v_cfg.student_button_visible, false) or v_is_test)
      and (coalesce(v_cfg.evaluation_enabled, false) or coalesce(v_cfg.complaint_enabled, false));
    v_has_complaints := exists (select 1 from public.tfb_complaints c where c.student_id = v_student_id);
  end if;

  return jsonb_build_object(
    'authenticated', true,
    'is_admin', v_admin,
    'is_manager', v_mgr.profile_id is not null,
    'can_view_evaluations', v_admin or coalesce(v_mgr.can_view_evaluations, false),
    'can_manage_complaints', v_admin or coalesce(v_mgr.can_manage_complaints, false),
    'is_student', v_student_id is not null,
    'is_test_student', v_is_test,
    'student_visible', v_visible,
    'has_complaints', v_has_complaints,
    'evaluation_enabled', v_visible and coalesce(v_cfg.evaluation_enabled, false),
    'complaint_enabled', v_visible and coalesce(v_cfg.complaint_enabled, false)
  );
end;
$$;

-- ใช้ภายในเท่านั้น: ตรวจสิทธิ์นักเรียนแล้วคืน students.id
create or replace function public.tfb_student_gate(p_kind text)
returns integer language plpgsql stable security definer set search_path = pg_catalog, public as $$
declare
  v_access jsonb := public.tfb_my_access();
  v_student_id integer;
begin
  if not coalesce((v_access ->> 'is_student')::boolean, false) then
    raise exception 'TFB_NOT_STUDENT' using errcode = '42501';
  end if;
  if p_kind = 'evaluation' and not coalesce((v_access ->> 'evaluation_enabled')::boolean, false) then
    raise exception 'TFB_EVALUATION_CLOSED' using errcode = '42501';
  elsif p_kind = 'complaint' and not coalesce((v_access ->> 'complaint_enabled')::boolean, false) then
    raise exception 'TFB_COMPLAINT_CLOSED' using errcode = '42501';
  elsif p_kind = 'view' and not (coalesce((v_access ->> 'student_visible')::boolean, false)
      or coalesce((v_access ->> 'has_complaints')::boolean, false)) then
    raise exception 'TFB_CLOSED' using errcode = '42501';
  end if;
  select s.id into v_student_id from public.students s
  where s.profile_id = auth.uid() and s.is_active is true order by s.id limit 1;
  return v_student_id;
end;
$$;

-- ── ฝั่งนักเรียน ──────────────────────────────────────────────────────────────
create or replace function public.tfb_student_home()
returns jsonb language plpgsql stable security definer set search_path = pg_catalog, public as $$
declare
  v_student_id integer;
  v_year integer;
  v_sem integer;
begin
  v_student_id := public.tfb_student_gate('view');
  select t.academic_year, t.semester into v_year, v_sem from public.tfb_current_term() t;

  return jsonb_build_object(
    'access', public.tfb_my_access(),
    'term', jsonb_build_object('academic_year', v_year, 'semester', v_sem),
    'questions', coalesce((
      select jsonb_agg(jsonb_build_object('id', q.id, 'text', q.question_text) order by q.sort_order, q.id)
      from public.tfb_questions q where q.is_active
    ), '[]'::jsonb),
    'classes', coalesce((
      select jsonb_agg(jsonb_build_object(
        'class_id', c.id,
        'class_name', c.class_name,
        'subject_code', ms.subject_code,
        'subject_name', ms.subject_name,
        'teacher_id', t.id,
        'teacher_name', t.full_name,
        'evaluated_at', e.updated_at,
        'answers', e.answers,
        'comment', e.comment
      ) order by ms.subject_name nulls last, c.class_name, c.id)
      from public.class_students cs
      join public.classes c on c.id = cs.class_id
      left join public.master_subjects ms on ms.id = c.course_id
      left join public.teachers t on t.id = ms.teacher_id
      left join public.tfb_evaluations e on e.student_id = v_student_id and e.class_id = c.id
      where cs.student_id = v_student_id and c.academic_year = v_year and c.semester = v_sem
    ), '[]'::jsonb),
    'complaints', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', x.id,
        'ticket_code', x.ticket_code,
        'topic', x.topic,
        'status', x.status,
        'privacy', x.privacy,
        'is_urgent', x.is_urgent,
        'created_at', x.created_at,
        'updated_at', x.updated_at,
        'subject_name', ms.subject_name,
        'teacher_name', t.full_name,
        'updates', coalesce((
          select jsonb_agg(jsonb_build_object('status', u.status, 'message', u.message, 'created_at', u.created_at)
            order by u.created_at, u.id)
          from public.tfb_complaint_updates u
          where u.complaint_id = x.id and not u.is_internal
        ), '[]'::jsonb)
      ) order by x.created_at desc)
      from public.tfb_complaints x
      left join public.classes c on c.id = x.class_id
      left join public.master_subjects ms on ms.id = c.course_id
      left join public.teachers t on t.id = x.teacher_id
      where x.student_id = v_student_id
    ), '[]'::jsonb)
  );
end;
$$;

create or replace function public.tfb_submit_evaluation(p_class_id integer, p_answers jsonb, p_comment text default null)
returns jsonb language plpgsql volatile security definer set search_path = pg_catalog, public as $$
declare
  v_student_id integer;
  v_year integer;
  v_sem integer;
  v_teacher_id integer;
  v_clean jsonb := '{}'::jsonb;
  v_key text;
  v_value jsonb;
  v_answered integer := 0;
  v_comment text := nullif(btrim(coalesce(p_comment, '')), '');
begin
  v_student_id := public.tfb_student_gate('evaluation');
  select t.academic_year, t.semester into v_year, v_sem from public.tfb_current_term() t;

  select ms.teacher_id into v_teacher_id
  from public.class_students cs
  join public.classes c on c.id = cs.class_id
  left join public.master_subjects ms on ms.id = c.course_id
  where cs.student_id = v_student_id and c.id = p_class_id
    and c.academic_year = v_year and c.semester = v_sem;
  if not found then
    raise exception 'TFB_CLASS_NOT_ENROLLED' using errcode = '42501';
  end if;

  if p_answers is null or jsonb_typeof(p_answers) <> 'object' then
    raise exception 'TFB_INVALID_ANSWERS' using errcode = '22023';
  end if;
  for v_key, v_value in select a.key, a.value from jsonb_each(p_answers) a loop
    continue when not exists (select 1 from public.tfb_questions q where q.id::text = v_key and q.is_active);
    if jsonb_typeof(v_value) = 'null' then
      v_clean := v_clean || jsonb_build_object(v_key, null);
    elsif jsonb_typeof(v_value) = 'number' and (v_value #>> '{}')::numeric in (1, 2, 3, 4, 5) then
      v_clean := v_clean || jsonb_build_object(v_key, (v_value #>> '{}')::integer);
      v_answered := v_answered + 1;
    else
      raise exception 'TFB_INVALID_SCORE' using errcode = '22023';
    end if;
  end loop;

  if v_comment is not null and char_length(v_comment) > 1000 then
    raise exception 'TFB_COMMENT_TOO_LONG' using errcode = '22023';
  end if;
  if v_answered = 0 and v_comment is null then
    raise exception 'TFB_EMPTY_EVALUATION' using errcode = '22023';
  end if;

  insert into public.tfb_evaluations(student_id, class_id, teacher_id, academic_year, semester, answers, comment)
  values (v_student_id, p_class_id, v_teacher_id, v_year, v_sem, v_clean, v_comment)
  on conflict (student_id, class_id) do update
    set answers = excluded.answers, comment = excluded.comment,
        teacher_id = excluded.teacher_id, updated_at = now();

  return jsonb_build_object('ok', true, 'answered', v_answered);
end;
$$;

create or replace function public.tfb_submit_complaint(
  p_class_id integer, p_topic text, p_detail text,
  p_privacy text default 'confidential', p_is_urgent boolean default false
)
returns jsonb language plpgsql volatile security definer set search_path = pg_catalog, public as $$
declare
  v_student_id integer;
  v_year integer;
  v_sem integer;
  v_teacher_id integer;
  v_detail text := btrim(coalesce(p_detail, ''));
  v_ticket text;
  v_id bigint;
  v_try integer := 0;
begin
  v_student_id := public.tfb_student_gate('complaint');
  select t.academic_year, t.semester into v_year, v_sem from public.tfb_current_term() t;

  if p_topic is null or p_topic not in ('teaching_time', 'teaching_grading', 'treatment', 'bullying', 'safety', 'other') then
    raise exception 'TFB_INVALID_TOPIC' using errcode = '22023';
  end if;
  if coalesce(p_privacy, '') not in ('confidential', 'anonymous') then
    raise exception 'TFB_INVALID_PRIVACY' using errcode = '22023';
  end if;
  if char_length(v_detail) < 10 or char_length(v_detail) > 3000 then
    raise exception 'TFB_INVALID_DETAIL' using errcode = '22023';
  end if;

  if p_class_id is not null then
    select ms.teacher_id into v_teacher_id
    from public.class_students cs
    join public.classes c on c.id = cs.class_id
    left join public.master_subjects ms on ms.id = c.course_id
    where cs.student_id = v_student_id and c.id = p_class_id
      and c.academic_year = v_year and c.semester = v_sem;
    if not found then
      raise exception 'TFB_CLASS_NOT_ENROLLED' using errcode = '42501';
    end if;
  end if;

  if (select count(*) from public.tfb_complaints x
      where x.student_id = v_student_id and x.created_at > now() - interval '24 hours') >= 5 then
    raise exception 'TFB_RATE_LIMIT' using errcode = 'P0001';
  end if;

  loop
    v_try := v_try + 1;
    v_ticket := 'TFB-' || to_char(now() at time zone 'Asia/Bangkok', 'YYMM') || '-'
      || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6));
    exit when not exists (select 1 from public.tfb_complaints x where x.ticket_code = v_ticket) or v_try > 5;
  end loop;

  insert into public.tfb_complaints(ticket_code, student_id, class_id, teacher_id, academic_year, semester,
    topic, detail, privacy, is_urgent)
  values (v_ticket, v_student_id, p_class_id, v_teacher_id, v_year, v_sem,
    p_topic, v_detail, p_privacy, coalesce(p_is_urgent, false))
  returning id into v_id;

  insert into public.tfb_complaint_updates(complaint_id, status, message, is_internal, created_by)
  values (v_id, 'received', 'รับเรื่องแล้ว ส่งถึงผู้รับผิดชอบ', false, null);

  return jsonb_build_object('id', v_id, 'ticket_code', v_ticket);
end;
$$;

-- ── ฝั่งแอดมิน/ผู้รับผิดชอบ: ผลประเมิน ─────────────────────────────────────────
create or replace function public.tfb_evaluation_summary(p_academic_year integer default null, p_semester integer default null)
returns jsonb language plpgsql stable security definer set search_path = pg_catalog, public as $$
declare
  v_year integer;
  v_sem integer;
  v_min integer;
  v_result jsonb;
begin
  if not public.tfb_can('evaluations') then
    raise exception 'TFB_FORBIDDEN' using errcode = '42501';
  end if;
  select t.academic_year, t.semester into v_year, v_sem from public.tfb_current_term() t;
  v_year := coalesce(p_academic_year, v_year);
  v_sem := coalesce(p_semester, v_sem);
  select s.min_report_responses into v_min from public.tfb_settings s where s.id = 1;
  v_min := coalesce(v_min, 5);

  with cls as (
    select c.id as class_id, c.class_name, ms.subject_code, ms.subject_name,
      t.id as teacher_id, t.full_name as teacher_name, t.dept as teacher_dept,
      (select count(*) from public.class_students cs where cs.class_id = c.id)::integer as enrolled
    from public.classes c
    left join public.master_subjects ms on ms.id = c.course_id
    left join public.teachers t on t.id = ms.teacher_id
    where c.academic_year = v_year and c.semester = v_sem
  ),
  ev as (
    select e.class_id, count(*)::integer as responses, count(e.comment)::integer as comments
    from public.tfb_evaluations e
    where e.academic_year = v_year and e.semester = v_sem
    group by e.class_id
  ),
  ans as (
    select e.class_id, a.key as question_id, (a.value #>> '{}')::numeric as score
    from public.tfb_evaluations e
    cross join lateral jsonb_each(e.answers) a
    where e.academic_year = v_year and e.semester = v_sem and jsonb_typeof(a.value) = 'number'
  ),
  class_q as (
    select class_id, question_id, avg(score) as avg_score from ans group by class_id, question_id
  ),
  class_scores as (
    select class_id, jsonb_object_agg(question_id, round(avg_score, 2)) as scores from class_q group by class_id
  ),
  class_overall as (
    select class_id, avg(score) as overall from ans group by class_id
  ),
  teacher_totals as (
    select cls.teacher_id, max(cls.teacher_name) as teacher_name, max(cls.teacher_dept) as teacher_dept,
      count(*)::integer as classes, sum(cls.enrolled)::integer as enrolled,
      coalesce(sum(ev.responses), 0)::integer as responses, coalesce(sum(ev.comments), 0)::integer as comments
    from cls left join ev on ev.class_id = cls.class_id
    where cls.teacher_id is not null and cls.enrolled > 0
    group by cls.teacher_id
  ),
  teacher_q as (
    select cls.teacher_id, ans.question_id, avg(ans.score) as avg_score
    from ans join cls on cls.class_id = ans.class_id
    where cls.teacher_id is not null
    group by cls.teacher_id, ans.question_id
  ),
  teacher_scores as (
    select teacher_id, jsonb_object_agg(question_id, round(avg_score, 2)) as scores from teacher_q group by teacher_id
  ),
  teacher_overall as (
    select cls.teacher_id, avg(ans.score) as overall
    from ans join cls on cls.class_id = ans.class_id
    where cls.teacher_id is not null
    group by cls.teacher_id
  )
  select jsonb_build_object(
    'term', jsonb_build_object('academic_year', v_year, 'semester', v_sem),
    'min_responses', v_min,
    'questions', coalesce((
      select jsonb_agg(jsonb_build_object('id', q.id, 'text', q.question_text, 'is_active', q.is_active) order by q.sort_order, q.id)
      from public.tfb_questions q
    ), '[]'::jsonb),
    'totals', jsonb_build_object(
      'responses', (select coalesce(sum(ev.responses), 0) from ev),
      'students', (select count(distinct e.student_id) from public.tfb_evaluations e where e.academic_year = v_year and e.semester = v_sem),
      'classes', (select count(*) from cls where cls.enrolled > 0),
      'classes_with_responses', (select count(*) from ev),
      'classes_visible', (select count(*) from ev where ev.responses >= v_min)
    ),
    'teachers', coalesce((
      select jsonb_agg(jsonb_build_object(
        'teacher_id', tt.teacher_id,
        'teacher_name', tt.teacher_name,
        'teacher_dept', tt.teacher_dept,
        'classes', tt.classes,
        'enrolled', tt.enrolled,
        'responses', tt.responses,
        'visible', tt.responses >= v_min,
        'comments', case when tt.responses >= v_min then tt.comments end,
        'scores', case when tt.responses >= v_min then ts.scores end,
        'overall', case when tt.responses >= v_min then round(tov.overall, 2) end
      ) order by tt.teacher_name)
      from teacher_totals tt
      left join teacher_scores ts on ts.teacher_id = tt.teacher_id
      left join teacher_overall tov on tov.teacher_id = tt.teacher_id
    ), '[]'::jsonb),
    'classes', coalesce((
      select jsonb_agg(jsonb_build_object(
        'class_id', cls.class_id,
        'class_name', cls.class_name,
        'subject_code', cls.subject_code,
        'subject_name', cls.subject_name,
        'teacher_id', cls.teacher_id,
        'teacher_name', cls.teacher_name,
        'teacher_dept', cls.teacher_dept,
        'enrolled', cls.enrolled,
        'responses', coalesce(ev.responses, 0),
        'visible', coalesce(ev.responses, 0) >= v_min,
        'comments', case when coalesce(ev.responses, 0) >= v_min then ev.comments end,
        'scores', case when coalesce(ev.responses, 0) >= v_min then cs.scores end,
        'overall', case when coalesce(ev.responses, 0) >= v_min then round(co.overall, 2) end
      ) order by cls.teacher_name nulls last, cls.subject_name, cls.class_name)
      from cls
      left join ev on ev.class_id = cls.class_id
      left join class_scores cs on cs.class_id = cls.class_id
      left join class_overall co on co.class_id = cls.class_id
      where cls.enrolled > 0
    ), '[]'::jsonb)
  ) into v_result;

  return v_result;
end;
$$;

create or replace function public.tfb_evaluation_comments(
  p_class_id integer default null, p_teacher_id integer default null,
  p_academic_year integer default null, p_semester integer default null
)
returns jsonb language plpgsql stable security definer set search_path = pg_catalog, public as $$
declare
  v_year integer;
  v_sem integer;
  v_min integer;
  v_responses integer;
begin
  if not public.tfb_can('evaluations') then
    raise exception 'TFB_FORBIDDEN' using errcode = '42501';
  end if;
  if p_class_id is null and p_teacher_id is null then
    raise exception 'TFB_TARGET_REQUIRED' using errcode = '22023';
  end if;
  select t.academic_year, t.semester into v_year, v_sem from public.tfb_current_term() t;
  v_year := coalesce(p_academic_year, v_year);
  v_sem := coalesce(p_semester, v_sem);
  select s.min_report_responses into v_min from public.tfb_settings s where s.id = 1;
  v_min := coalesce(v_min, 5);

  select count(*) into v_responses
  from public.tfb_evaluations e
  join public.classes c on c.id = e.class_id
  left join public.master_subjects ms on ms.id = c.course_id
  where e.academic_year = v_year and e.semester = v_sem
    and (p_class_id is null or c.id = p_class_id)
    and (p_teacher_id is null or ms.teacher_id = p_teacher_id);

  if v_responses < v_min then
    return jsonb_build_object('visible', false, 'responses', v_responses, 'min_responses', v_min, 'comments', '[]'::jsonb);
  end if;

  return jsonb_build_object(
    'visible', true,
    'responses', v_responses,
    'min_responses', v_min,
    'comments', coalesce((
      select jsonb_agg(jsonb_build_object(
        'text', e.comment,
        'date', (e.updated_at at time zone 'Asia/Bangkok')::date,
        'class_name', c.class_name,
        'subject_name', ms.subject_name
      ) order by e.updated_at desc)
      from public.tfb_evaluations e
      join public.classes c on c.id = e.class_id
      left join public.master_subjects ms on ms.id = c.course_id
      where e.academic_year = v_year and e.semester = v_sem and e.comment is not null
        and (p_class_id is null or c.id = p_class_id)
        and (p_teacher_id is null or ms.teacher_id = p_teacher_id)
    ), '[]'::jsonb)
  );
end;
$$;

-- ── ฝั่งแอดมิน/ผู้รับผิดชอบ: เรื่องร้องเรียน ────────────────────────────────────
create or replace function public.tfb_complaint_list(p_status text default null, p_search text default null, p_limit integer default 300)
returns jsonb language plpgsql stable security definer set search_path = pg_catalog, public as $$
declare
  v_query text := nullif(lower(btrim(coalesce(p_search, ''))), '');
  v_status text := nullif(btrim(coalesce(p_status, '')), '');
  v_limit integer := greatest(1, least(coalesce(p_limit, 300), 1000));
begin
  if not public.tfb_can('complaints') then
    raise exception 'TFB_FORBIDDEN' using errcode = '42501';
  end if;

  return jsonb_build_object(
    'counts', (
      select jsonb_build_object(
        'total', count(*),
        'open', count(*) filter (where x.status <> 'closed'),
        'received', count(*) filter (where x.status = 'received'),
        'reviewing', count(*) filter (where x.status = 'reviewing'),
        'action_taken', count(*) filter (where x.status = 'action_taken'),
        'closed', count(*) filter (where x.status = 'closed'),
        'urgent_open', count(*) filter (where x.is_urgent and x.status <> 'closed')
      )
      from public.tfb_complaints x
      where not public.tfb_is_conflicted(x.teacher_id)
    ),
    'items', coalesce((
      select jsonb_agg(r.item order by r.urgent_open desc, r.is_closed, r.created_at desc)
      from (
        select
          (x.is_urgent and x.status <> 'closed') as urgent_open,
          (x.status = 'closed') as is_closed,
          x.created_at,
          jsonb_build_object(
            'id', x.id,
            'ticket_code', x.ticket_code,
            'topic', x.topic,
            'status', x.status,
            'privacy', x.privacy,
            'is_urgent', x.is_urgent,
            'created_at', x.created_at,
            'updated_at', x.updated_at,
            'class_name', c.class_name,
            'subject_name', ms.subject_name,
            'teacher_name', t.full_name,
            'detail_preview', left(x.detail, 160),
            'student', case when x.privacy = 'confidential' then jsonb_build_object(
              'full_name', s.full_name, 'student_code', s.student_code, 'main_room', s.main_room) end
          ) as item
        from public.tfb_complaints x
        left join public.classes c on c.id = x.class_id
        left join public.master_subjects ms on ms.id = c.course_id
        left join public.teachers t on t.id = x.teacher_id
        left join public.students s on s.id = x.student_id
        where not public.tfb_is_conflicted(x.teacher_id)
          and (v_status is null
            or (v_status = 'open' and x.status <> 'closed')
            or (v_status = 'urgent' and x.is_urgent and x.status <> 'closed')
            or x.status = v_status)
          and (v_query is null or strpos(lower(concat_ws(' ',
            x.ticket_code, t.full_name, ms.subject_name, ms.subject_code, c.class_name, x.detail,
            case when x.privacy = 'confidential' then concat_ws(' ', s.full_name, s.student_code, s.main_room) end
          )), v_query) > 0)
        order by (x.is_urgent and x.status <> 'closed') desc, (x.status = 'closed'), x.created_at desc
        limit v_limit
      ) r
    ), '[]'::jsonb)
  );
end;
$$;

create or replace function public.tfb_complaint_detail(p_id bigint)
returns jsonb language plpgsql stable security definer set search_path = pg_catalog, public as $$
declare
  v_teacher_id integer;
begin
  if not public.tfb_can('complaints') then
    raise exception 'TFB_FORBIDDEN' using errcode = '42501';
  end if;
  select x.teacher_id into v_teacher_id from public.tfb_complaints x where x.id = p_id;
  if not found or public.tfb_is_conflicted(v_teacher_id) then
    raise exception 'TFB_NOT_FOUND' using errcode = 'P0002';
  end if;

  return jsonb_build_object(
    'complaint', (
      select jsonb_build_object(
        'id', x.id,
        'ticket_code', x.ticket_code,
        'topic', x.topic,
        'status', x.status,
        'privacy', x.privacy,
        'is_urgent', x.is_urgent,
        'detail', x.detail,
        'created_at', x.created_at,
        'updated_at', x.updated_at,
        'closed_at', x.closed_at,
        'academic_year', x.academic_year,
        'semester', x.semester,
        'class_name', c.class_name,
        'subject_code', ms.subject_code,
        'subject_name', ms.subject_name,
        'teacher_name', t.full_name,
        'teacher_code', t.teacher_code,
        'student', case when x.privacy = 'confidential' then jsonb_build_object(
          'full_name', s.full_name, 'student_code', s.student_code, 'main_room', s.main_room) end
      )
      from public.tfb_complaints x
      left join public.classes c on c.id = x.class_id
      left join public.master_subjects ms on ms.id = c.course_id
      left join public.teachers t on t.id = x.teacher_id
      left join public.students s on s.id = x.student_id
      where x.id = p_id
    ),
    'updates', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', u.id,
        'status', u.status,
        'message', u.message,
        'is_internal', u.is_internal,
        'created_at', u.created_at,
        'author', coalesce(a.full_name, case when u.created_by is null then 'ระบบ' else 'ผู้ดูแลระบบ' end)
      ) order by u.created_at, u.id)
      from public.tfb_complaint_updates u
      left join lateral (
        select t2.full_name from public.teachers t2 where t2.profile_id = u.created_by order by t2.id limit 1
      ) a on true
      where u.complaint_id = p_id
    ), '[]'::jsonb)
  );
end;
$$;

create or replace function public.tfb_complaint_update(
  p_id bigint, p_status text default null, p_message text default null, p_is_internal boolean default false
)
returns jsonb language plpgsql volatile security definer set search_path = pg_catalog, public as $$
declare
  v_current_status text;
  v_teacher_id integer;
  v_message text := nullif(btrim(coalesce(p_message, '')), '');
  v_internal boolean := coalesce(p_is_internal, false);
  v_status_changed boolean;
begin
  if not public.tfb_can('complaints') then
    raise exception 'TFB_FORBIDDEN' using errcode = '42501';
  end if;
  select x.status, x.teacher_id into v_current_status, v_teacher_id
  from public.tfb_complaints x where x.id = p_id for update;
  if not found or public.tfb_is_conflicted(v_teacher_id) then
    raise exception 'TFB_NOT_FOUND' using errcode = 'P0002';
  end if;
  if p_status is not null and p_status not in ('received', 'reviewing', 'action_taken', 'closed') then
    raise exception 'TFB_INVALID_STATUS' using errcode = '22023';
  end if;
  if v_message is not null and char_length(v_message) > 2000 then
    raise exception 'TFB_MESSAGE_TOO_LONG' using errcode = '22023';
  end if;

  v_status_changed := p_status is not null and p_status <> v_current_status;
  if not v_status_changed and v_message is null then
    raise exception 'TFB_NOTHING_TO_UPDATE' using errcode = '22023';
  end if;

  if v_status_changed then
    update public.tfb_complaints
      set status = p_status, updated_at = now(),
          closed_at = case when p_status = 'closed' then now() else null end
      where id = p_id;
    insert into public.tfb_complaint_updates(complaint_id, status, message, is_internal, created_by)
    values (p_id, p_status, case when v_internal then null else v_message end, false, auth.uid());
    if v_internal and v_message is not null then
      insert into public.tfb_complaint_updates(complaint_id, status, message, is_internal, created_by)
      values (p_id, null, v_message, true, auth.uid());
    end if;
  else
    insert into public.tfb_complaint_updates(complaint_id, status, message, is_internal, created_by)
    values (p_id, null, v_message, v_internal, auth.uid());
    update public.tfb_complaints set updated_at = now() where id = p_id;
  end if;

  return jsonb_build_object('ok', true);
end;
$$;

-- ── ฝั่งแอดมิน: ตั้งค่า / คำถาม / มอบสิทธิ์ ──────────────────────────────────────
create or replace function public.tfb_admin_get_settings()
returns jsonb language plpgsql stable security definer set search_path = pg_catalog, public as $$
declare
  v_cfg public.tfb_settings%rowtype;
begin
  if not public.tfb_is_admin() then
    raise exception 'TFB_FORBIDDEN' using errcode = '42501';
  end if;
  select * into v_cfg from public.tfb_settings where id = 1;

  return jsonb_build_object(
    'settings', jsonb_build_object(
      'student_button_visible', coalesce(v_cfg.student_button_visible, false),
      'evaluation_enabled', coalesce(v_cfg.evaluation_enabled, true),
      'complaint_enabled', coalesce(v_cfg.complaint_enabled, true),
      'test_student_codes', to_jsonb(coalesce(v_cfg.test_student_codes, '{}'::text[])),
      'min_report_responses', coalesce(v_cfg.min_report_responses, 5),
      'updated_at', v_cfg.updated_at
    ),
    'test_students', coalesce((
      select jsonb_agg(jsonb_build_object(
        'code', u.code,
        'found', s.id is not null,
        'full_name', s.full_name,
        'main_room', s.main_room,
        'has_account', s.profile_id is not null
      ) order by u.ord)
      from unnest(coalesce(v_cfg.test_student_codes, '{}'::text[])) with ordinality as u(code, ord)
      left join lateral (
        select st.id, st.full_name, st.main_room, st.profile_id
        from public.students st where st.student_code = u.code
        order by st.is_active desc nulls last, st.id limit 1
      ) s on true
    ), '[]'::jsonb),
    'questions', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', q.id, 'text', q.question_text, 'sort_order', q.sort_order, 'is_active', q.is_active
      ) order by q.sort_order, q.id)
      from public.tfb_questions q
    ), '[]'::jsonb),
    'managers', coalesce((
      select jsonb_agg(jsonb_build_object(
        'profile_id', m.profile_id,
        'can_view_evaluations', m.can_view_evaluations,
        'can_manage_complaints', m.can_manage_complaints,
        'created_at', m.created_at,
        'teacher', (
          select jsonb_build_object('id', t.id, 'full_name', t.full_name, 'teacher_code', t.teacher_code,
            'dept', t.dept, 'subject_group', t.subject_group, 'image_url', t.image_url)
          from public.teachers t where t.profile_id = m.profile_id order by t.id limit 1
        )
      ) order by m.created_at)
      from public.tfb_managers m
    ), '[]'::jsonb)
  );
end;
$$;

create or replace function public.tfb_admin_save_settings(
  p_student_button_visible boolean, p_evaluation_enabled boolean, p_complaint_enabled boolean,
  p_test_student_codes text[], p_min_report_responses integer
)
returns jsonb language plpgsql volatile security definer set search_path = pg_catalog, public as $$
declare
  v_codes text[];
begin
  if not public.tfb_is_admin() then
    raise exception 'TFB_FORBIDDEN' using errcode = '42501';
  end if;
  if p_min_report_responses is null or p_min_report_responses not between 1 and 50 then
    raise exception 'TFB_INVALID_MIN_RESPONSES' using errcode = '22023';
  end if;

  select coalesce(array_agg(z.code order by z.first_ord), '{}'::text[]) into v_codes
  from (
    select btrim(u.code) as code, min(u.ord) as first_ord
    from unnest(coalesce(p_test_student_codes, '{}'::text[])) with ordinality as u(code, ord)
    where btrim(coalesce(u.code, '')) <> ''
    group by btrim(u.code)
  ) z;
  if cardinality(v_codes) > 300 then
    raise exception 'TFB_TOO_MANY_TEST_STUDENTS' using errcode = '22023';
  end if;

  insert into public.tfb_settings(id) values (1) on conflict (id) do nothing;
  update public.tfb_settings set
    student_button_visible = coalesce(p_student_button_visible, false),
    evaluation_enabled = coalesce(p_evaluation_enabled, true),
    complaint_enabled = coalesce(p_complaint_enabled, true),
    test_student_codes = v_codes,
    min_report_responses = p_min_report_responses,
    updated_by = auth.uid(),
    updated_at = now()
  where id = 1;

  return public.tfb_admin_get_settings();
end;
$$;

create or replace function public.tfb_admin_save_question(
  p_id bigint, p_question_text text, p_is_active boolean default true, p_sort_order integer default null
)
returns jsonb language plpgsql volatile security definer set search_path = pg_catalog, public as $$
declare
  v_text text := btrim(coalesce(p_question_text, ''));
  v_id bigint;
begin
  if not public.tfb_is_admin() then
    raise exception 'TFB_FORBIDDEN' using errcode = '42501';
  end if;
  if char_length(v_text) < 3 or char_length(v_text) > 300 then
    raise exception 'TFB_INVALID_QUESTION' using errcode = '22023';
  end if;

  if p_id is null then
    insert into public.tfb_questions(question_text, sort_order, is_active)
    values (v_text,
      coalesce(p_sort_order, (select coalesce(max(q.sort_order), 0) + 10 from public.tfb_questions q)),
      coalesce(p_is_active, true))
    returning id into v_id;
  else
    update public.tfb_questions set
      question_text = v_text,
      is_active = coalesce(p_is_active, is_active),
      sort_order = coalesce(p_sort_order, sort_order)
    where id = p_id
    returning id into v_id;
    if v_id is null then
      raise exception 'TFB_NOT_FOUND' using errcode = 'P0002';
    end if;
  end if;

  return jsonb_build_object('id', v_id);
end;
$$;

-- ค้นหาครูแบบ "พิมพ์อะไรก็เจอ": ทุกคำที่พิมพ์ (คั่นด้วยช่องว่าง) ต้องพบในข้อมูลรวมของครู
create or replace function public.tfb_admin_search_teachers(p_query text)
returns jsonb language plpgsql stable security definer set search_path = pg_catalog, public as $$
declare
  v_tokens text[];
begin
  if not public.tfb_is_admin() then
    raise exception 'TFB_FORBIDDEN' using errcode = '42501';
  end if;
  v_tokens := array(
    select lower(tok) from regexp_split_to_table(btrim(coalesce(p_query, '')), '\s+') as tok where tok <> ''
  );
  if cardinality(v_tokens) = 0 then
    return '[]'::jsonb;
  end if;

  return coalesce((
    select jsonb_agg(r.item order by r.has_account desc, r.full_name)
    from (
      select
        t.profile_id is not null as has_account,
        t.full_name,
        jsonb_build_object(
          'teacher_id', t.id,
          'full_name', t.full_name,
          'teacher_code', t.teacher_code,
          'dept', t.dept,
          'dept_name', d.dept_name,
          'subject_group', t.subject_group,
          'position', t.position,
          'image_url', t.image_url,
          'profile_id', t.profile_id,
          'has_account', t.profile_id is not null,
          'is_manager', m.profile_id is not null,
          'can_view_evaluations', coalesce(m.can_view_evaluations, false),
          'can_manage_complaints', coalesce(m.can_manage_complaints, false)
        ) as item
      from public.teachers t
      left join public.departments d on d.dept_code = t.dept
      left join public.tfb_managers m on m.profile_id = t.profile_id
      where not exists (
        select 1 from unnest(v_tokens) as tok
        where strpos(lower(concat_ws(' ',
          t.full_name, t.teacher_code, t.username, t.login_email, t.phone, t.dept, d.dept_name,
          t.subject_group, t.skill_group, t.staff_type, t.category, t.position, t.positions::text
        )), tok) = 0
      )
      order by (t.profile_id is not null) desc, t.full_name
      limit 30
    ) r
  ), '[]'::jsonb);
end;
$$;

create or replace function public.tfb_admin_grant_manager(
  p_profile_id uuid, p_can_view_evaluations boolean default true, p_can_manage_complaints boolean default true
)
returns jsonb language plpgsql volatile security definer set search_path = pg_catalog, public as $$
begin
  if not public.tfb_is_admin() then
    raise exception 'TFB_FORBIDDEN' using errcode = '42501';
  end if;
  if p_profile_id is null or not exists (select 1 from public.teachers t where t.profile_id = p_profile_id) then
    raise exception 'TFB_TEACHER_ACCOUNT_REQUIRED' using errcode = '22023';
  end if;
  if not coalesce(p_can_view_evaluations, false) and not coalesce(p_can_manage_complaints, false) then
    raise exception 'TFB_PERMISSION_REQUIRED' using errcode = '22023';
  end if;

  insert into public.tfb_managers(profile_id, can_view_evaluations, can_manage_complaints, granted_by)
  values (p_profile_id, coalesce(p_can_view_evaluations, false), coalesce(p_can_manage_complaints, false), auth.uid())
  on conflict (profile_id) do update set
    can_view_evaluations = excluded.can_view_evaluations,
    can_manage_complaints = excluded.can_manage_complaints,
    updated_at = now();

  return jsonb_build_object('ok', true);
end;
$$;

create or replace function public.tfb_admin_revoke_manager(p_profile_id uuid)
returns jsonb language plpgsql volatile security definer set search_path = pg_catalog, public as $$
begin
  if not public.tfb_is_admin() then
    raise exception 'TFB_FORBIDDEN' using errcode = '42501';
  end if;
  delete from public.tfb_managers where profile_id = p_profile_id;
  return jsonb_build_object('ok', true);
end;
$$;

-- ── สิทธิ์เรียกใช้ฟังก์ชัน ─────────────────────────────────────────────────────
revoke all on function public.tfb_is_admin() from public, anon;
revoke all on function public.tfb_can(text) from public, anon;
revoke all on function public.tfb_is_conflicted(integer) from public, anon, authenticated;
revoke all on function public.tfb_current_term() from public, anon;
revoke all on function public.tfb_my_access() from public, anon;
revoke all on function public.tfb_student_gate(text) from public, anon, authenticated;
revoke all on function public.tfb_student_home() from public, anon;
revoke all on function public.tfb_submit_evaluation(integer, jsonb, text) from public, anon;
revoke all on function public.tfb_submit_complaint(integer, text, text, text, boolean) from public, anon;
revoke all on function public.tfb_evaluation_summary(integer, integer) from public, anon;
revoke all on function public.tfb_evaluation_comments(integer, integer, integer, integer) from public, anon;
revoke all on function public.tfb_complaint_list(text, text, integer) from public, anon;
revoke all on function public.tfb_complaint_detail(bigint) from public, anon;
revoke all on function public.tfb_complaint_update(bigint, text, text, boolean) from public, anon;
revoke all on function public.tfb_admin_get_settings() from public, anon;
revoke all on function public.tfb_admin_save_settings(boolean, boolean, boolean, text[], integer) from public, anon;
revoke all on function public.tfb_admin_save_question(bigint, text, boolean, integer) from public, anon;
revoke all on function public.tfb_admin_search_teachers(text) from public, anon;
revoke all on function public.tfb_admin_grant_manager(uuid, boolean, boolean) from public, anon;
revoke all on function public.tfb_admin_revoke_manager(uuid) from public, anon;

grant execute on function public.tfb_is_admin() to authenticated;
grant execute on function public.tfb_can(text) to authenticated;
grant execute on function public.tfb_current_term() to authenticated;
grant execute on function public.tfb_my_access() to authenticated;
grant execute on function public.tfb_student_home() to authenticated;
grant execute on function public.tfb_submit_evaluation(integer, jsonb, text) to authenticated;
grant execute on function public.tfb_submit_complaint(integer, text, text, text, boolean) to authenticated;
grant execute on function public.tfb_evaluation_summary(integer, integer) to authenticated;
grant execute on function public.tfb_evaluation_comments(integer, integer, integer, integer) to authenticated;
grant execute on function public.tfb_complaint_list(text, text, integer) to authenticated;
grant execute on function public.tfb_complaint_detail(bigint) to authenticated;
grant execute on function public.tfb_complaint_update(bigint, text, text, boolean) to authenticated;
grant execute on function public.tfb_admin_get_settings() to authenticated;
grant execute on function public.tfb_admin_save_settings(boolean, boolean, boolean, text[], integer) to authenticated;
grant execute on function public.tfb_admin_save_question(bigint, text, boolean, integer) to authenticated;
grant execute on function public.tfb_admin_search_teachers(text) to authenticated;
grant execute on function public.tfb_admin_grant_manager(uuid, boolean, boolean) to authenticated;
grant execute on function public.tfb_admin_revoke_manager(uuid) to authenticated;
