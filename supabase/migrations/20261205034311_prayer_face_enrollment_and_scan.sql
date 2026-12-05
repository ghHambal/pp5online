-- Store only face descriptors, never the enrollment photographs or camera frames.
create extension if not exists vector with schema extensions;

create table public.prayer_face_templates (
  student_id integer primary key references public.students(id) on delete cascade,
  embedding extensions.vector not null,
  model_version text not null,
  enrollment_confirmed boolean not null default false check (enrollment_confirmed),
  enrolled_by_profile_id uuid not null references public.profiles(id),
  enrolled_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.prayer_face_templates enable row level security;
revoke all on public.prayer_face_templates from public, anon, authenticated;

create table public.prayer_face_enrollment_access (
  profile_id uuid not null references public.profiles(id) on delete cascade,
  main_room text not null,
  granted_by_profile_id uuid not null references public.profiles(id),
  granted_at timestamptz not null default now(),
  primary key (profile_id, main_room)
);
alter table public.prayer_face_enrollment_access enable row level security;
revoke all on public.prayer_face_enrollment_access from public, anon, authenticated;

create table public.prayer_face_audit_logs (
  id bigint generated always as identity primary key,
  actor_profile_id uuid not null references public.profiles(id),
  student_id integer references public.students(id) on delete set null,
  action text not null check (action in ('enrolled', 'updated', 'deleted', 'access_granted', 'access_revoked')),
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
alter table public.prayer_face_audit_logs enable row level security;
revoke all on public.prayer_face_audit_logs from public, anon, authenticated;

create or replace function public.prayer_face_my_enrollment_access()
returns jsonb language plpgsql stable security definer set search_path = pg_catalog, public as $$
declare v_uid uuid := auth.uid(); v_admin boolean;
begin
  if v_uid is null then raise exception 'authentication required' using errcode = '42501'; end if;
  v_admin := public.asr_prayer_is_admin();
  return jsonb_build_object(
    'is_admin', v_admin,
    'rooms', coalesce((
      select jsonb_agg(a.main_room order by a.main_room)
      from public.prayer_face_enrollment_access a where a.profile_id = v_uid
    ), '[]'::jsonb)
  );
end $$;
revoke all on function public.prayer_face_my_enrollment_access() from public, anon;
grant execute on function public.prayer_face_my_enrollment_access() to authenticated;

create or replace function public.prayer_face_enrollment_admin_data()
returns jsonb language plpgsql stable security definer set search_path = pg_catalog, public as $$
declare v_year integer; v_semester integer;
begin
  if auth.uid() is null or not public.asr_prayer_is_admin() then
    raise exception 'admin access required' using errcode = '42501';
  end if;
  select nullif(value, '')::integer into v_year from public.system_config where key = 'academicYear';
  select nullif(value, '')::integer into v_semester from public.system_config where key = 'semester';
  return jsonb_build_object(
    'teachers', coalesce((
      select jsonb_agg(jsonb_build_object(
        'profile_id', t.profile_id, 'teacher_code', t.teacher_code, 'full_name', t.full_name,
        'rooms', coalesce((select jsonb_agg(distinct h.main_room order by h.main_room)
          from public.homeroom_teachers h
          where h.teacher_id = t.id and h.academic_year = v_year and h.semester = v_semester), '[]'::jsonb)
      ) order by t.full_name)
      from public.teachers t where t.profile_id is not null and coalesce(t.staff_type, '') <> 'ลาออก'
        and exists (select 1 from public.homeroom_teachers h where h.teacher_id = t.id
          and h.academic_year = v_year and h.semester = v_semester)
    ), '[]'::jsonb),
    'grants', coalesce((
      select jsonb_agg(jsonb_build_object('profile_id', a.profile_id, 'main_room', a.main_room,
        'teacher_name', t.full_name, 'teacher_code', t.teacher_code) order by t.full_name, a.main_room)
      from public.prayer_face_enrollment_access a join public.teachers t on t.profile_id = a.profile_id
    ), '[]'::jsonb)
  );
end $$;
revoke all on function public.prayer_face_enrollment_admin_data() from public, anon;
grant execute on function public.prayer_face_enrollment_admin_data() to authenticated;

create or replace function public.prayer_face_enrollment_students(p_query text)
returns jsonb language plpgsql stable security definer set search_path = pg_catalog, public as $$
declare v_uid uuid := auth.uid(); v_query text := nullif(btrim(p_query), ''); v_result jsonb;
begin
  if v_uid is null then raise exception 'authentication required' using errcode = '42501'; end if;
  if v_query is null or length(v_query) < 2 then return '[]'::jsonb; end if;
  if not public.asr_prayer_is_admin() and not exists (
    select 1 from public.prayer_face_enrollment_access where profile_id = v_uid
  ) then raise exception 'ไม่มีสิทธิ์ลงทะเบียนใบหน้า' using errcode = '42501'; end if;
  select coalesce(jsonb_agg(jsonb_build_object(
    'id', s.id, 'student_code', s.student_code, 'full_name', s.full_name,
    'main_room', s.main_room, 'religion_room', s.religion_room, 'image_url', s.image_url,
    'has_template', t.student_id is not null
  ) order by s.full_name), '[]'::jsonb)
  into v_result
  from (
    select st.* from public.students st
    where st.is_active
      and (st.full_name ilike '%' || v_query || '%' or st.student_code ilike '%' || v_query || '%')
      and (public.asr_prayer_is_admin() or exists (
        select 1 from public.prayer_face_enrollment_access a
        where a.profile_id = v_uid and a.main_room in (st.main_room, st.religion_room)
      ))
    order by st.full_name limit 50
  ) s
  left join public.prayer_face_templates t on t.student_id = s.id;
  return v_result;
end $$;
revoke all on function public.prayer_face_enrollment_students(text) from public, anon;
grant execute on function public.prayer_face_enrollment_students(text) to authenticated;

create or replace function public.prayer_face_set_enrollment_access(
  p_profile_id uuid, p_main_room text, p_enabled boolean
)
returns void language plpgsql security definer set search_path = pg_catalog, public as $$
declare v_uid uuid := auth.uid(); v_year integer; v_semester integer;
begin
  if v_uid is null or not public.asr_prayer_is_admin() then
    raise exception 'admin access required' using errcode = '42501';
  end if;
  if p_profile_id is null or nullif(btrim(p_main_room), '') is null then
    raise exception 'กรุณาเลือกครูและห้องที่ปรึกษา';
  end if;
  select nullif(value, '')::integer into v_year from public.system_config where key = 'academicYear';
  select nullif(value, '')::integer into v_semester from public.system_config where key = 'semester';
  if not exists (
    select 1 from public.teachers t join public.homeroom_teachers h on h.teacher_id = t.id
    where t.profile_id = p_profile_id and h.main_room = btrim(p_main_room)
      and h.academic_year = v_year and h.semester = v_semester
  ) then raise exception 'เลือกได้เฉพาะห้องที่ครูเป็นที่ปรึกษาในภาคเรียนปัจจุบัน'; end if;
  if p_enabled then
    insert into public.prayer_face_enrollment_access(profile_id, main_room, granted_by_profile_id)
    values (p_profile_id, btrim(p_main_room), v_uid)
    on conflict (profile_id, main_room) do update set granted_by_profile_id = excluded.granted_by_profile_id, granted_at = now();
    insert into public.prayer_face_audit_logs(actor_profile_id, action, details)
    values (v_uid, 'access_granted', jsonb_build_object('profile_id', p_profile_id, 'main_room', btrim(p_main_room)));
  else
    delete from public.prayer_face_enrollment_access where profile_id = p_profile_id and main_room = btrim(p_main_room);
    insert into public.prayer_face_audit_logs(actor_profile_id, action, details)
    values (v_uid, 'access_revoked', jsonb_build_object('profile_id', p_profile_id, 'main_room', btrim(p_main_room)));
  end if;
end $$;
revoke all on function public.prayer_face_set_enrollment_access(uuid, text, boolean) from public, anon;
grant execute on function public.prayer_face_set_enrollment_access(uuid, text, boolean) to authenticated;

create or replace function public.prayer_face_can_enroll(p_student_id integer)
returns boolean language sql stable security definer set search_path = pg_catalog, public as $$
  select auth.uid() is not null and (
    public.asr_prayer_is_admin()
    or exists (
      select 1 from public.prayer_face_enrollment_access a
      join public.students s on s.id = p_student_id
      where a.profile_id = auth.uid() and a.main_room in (s.main_room, s.religion_room)
    )
  );
$$;
revoke all on function public.prayer_face_can_enroll(integer) from public, anon, authenticated;

create or replace function public.prayer_face_save_template(
  p_student_id integer, p_embedding extensions.vector, p_model_version text, p_enrollment_confirmed boolean
)
returns jsonb language plpgsql security definer set search_path = pg_catalog, public as $$
declare v_uid uuid := auth.uid(); v_existed boolean;
begin
  if v_uid is null then raise exception 'authentication required' using errcode = '42501'; end if;
  if not public.prayer_face_can_enroll(p_student_id) then raise exception 'ไม่มีสิทธิ์ลงทะเบียนใบหน้าในห้องนี้' using errcode = '42501'; end if;
  if p_enrollment_confirmed is distinct from true then raise exception 'กรุณายืนยันว่าได้รับอนุญาตและแจ้งวัตถุประสงค์การใช้ข้อมูลแล้ว'; end if;
  if p_embedding is null or extensions.vector_dims(p_embedding) not between 64 and 2000 then
    raise exception 'แม่แบบใบหน้าไม่ถูกต้อง';
  end if;
  if coalesce(length(p_model_version), 0) not between 1 and 100 then raise exception 'รุ่นโมเดลไม่ถูกต้อง'; end if;
  if not exists (select 1 from public.students s where s.id = p_student_id and s.is_active) then
    raise exception 'ไม่พบนักเรียนที่กำลังศึกษาอยู่';
  end if;
  select exists(select 1 from public.prayer_face_templates where student_id = p_student_id) into v_existed;
  insert into public.prayer_face_templates(student_id, embedding, model_version, enrollment_confirmed, enrolled_by_profile_id, enrolled_at, updated_at)
  values (p_student_id, p_embedding, p_model_version, true, v_uid, now(), now())
  on conflict(student_id) do update set embedding = excluded.embedding, model_version = excluded.model_version,
    enrollment_confirmed = true, enrolled_by_profile_id = excluded.enrolled_by_profile_id, enrolled_at = now(), updated_at = now();
  insert into public.prayer_face_audit_logs(actor_profile_id, student_id, action, details)
  values (v_uid, p_student_id, case when v_existed then 'updated' else 'enrolled' end,
    jsonb_build_object('model_version', p_model_version));
  return jsonb_build_object('student_id', p_student_id, 'updated', v_existed);
end $$;
revoke all on function public.prayer_face_save_template(integer, extensions.vector, text, boolean) from public, anon;
grant execute on function public.prayer_face_save_template(integer, extensions.vector, text, boolean) to authenticated;

create or replace function public.prayer_face_delete_template(p_student_id integer)
returns void language plpgsql security definer set search_path = pg_catalog, public as $$
declare v_uid uuid := auth.uid();
begin
  if v_uid is null or not public.prayer_face_can_enroll(p_student_id) then raise exception 'ไม่มีสิทธิ์ถอนทะเบียนใบหน้านี้' using errcode = '42501'; end if;
  delete from public.prayer_face_templates where student_id = p_student_id;
  insert into public.prayer_face_audit_logs(actor_profile_id, student_id, action)
  values (v_uid, p_student_id, 'deleted');
end $$;
revoke all on function public.prayer_face_delete_template(integer) from public, anon;
grant execute on function public.prayer_face_delete_template(integer) to authenticated;

create or replace function public.prayer_face_is_scanner()
returns boolean language plpgsql stable security definer set search_path = pg_catalog, public as $$
declare
  v_uid uuid := auth.uid();
  v_today text := case extract(dow from (now() at time zone 'Asia/Bangkok'))::integer
    when 0 then 'Sun' when 1 then 'Mon' when 2 then 'Tue' when 3 then 'Wed' when 4 then 'Thu' when 5 then 'Fri' else 'Sat' end;
  v_allowed boolean := false;
  v_teacher_code text;
  v_codes text;
begin
  if v_uid is null then return false; end if;
  v_allowed := public.asr_prayer_is_admin()
    or exists (select 1 from public.asr_prayer_access a where a.profile_id = v_uid and a.is_active and a.role_key in ('color_scanner','dorm_scanner'))
    or exists (select 1 from public.students s where s.profile_id = v_uid and s.is_active and s.can_scan_prayer);
  select t.teacher_code into v_teacher_code from public.teachers t where t.profile_id = v_uid limit 1;
  if v_teacher_code is not null then
    select string_agg(value, ',') into v_codes from public.system_config
    where key in ('prayerScannerTeachers', 'prayerScanner' || v_today);
    v_allowed := v_allowed or coalesce(position(',' || v_teacher_code || ',' in ',' || coalesce(replace(replace(v_codes, ' ', ','), ',,', ','), '') || ',') > 0, false);
  end if;
  return v_allowed;
end $$;
revoke all on function public.prayer_face_is_scanner() from public, anon, authenticated;

create or replace function public.prayer_face_match_candidate(
  p_embedding extensions.vector, p_prayer_period text
)
returns jsonb language plpgsql security definer set search_path = pg_catalog, public, extensions as $$
declare
  v_uid uuid := auth.uid();
  v_best record;
  v_second_similarity double precision;
  v_index integer := 0;
  v_row record;
begin
  if v_uid is null then raise exception 'authentication required' using errcode = '42501'; end if;
  if p_prayer_period is null or p_prayer_period not in ('dhuhr', 'asr') then raise exception 'ช่วงละหมาดไม่ถูกต้อง'; end if;
  if not public.prayer_face_is_scanner() then raise exception 'บัญชีนี้ไม่มีสิทธิ์ใช้กล้องสแกนละหมาด' using errcode = '42501'; end if;
  if p_embedding is null or extensions.vector_dims(p_embedding) not between 64 and 2000 then return jsonb_build_object('matched', false); end if;

  for v_row in
    select s.id, s.student_code, s.full_name, s.main_room, s.image_url,
      round(greatest(0::numeric, least(1::numeric,
        ((0.8 - 0.5 * (t.embedding <-> p_embedding)) / 0.6)::numeric))::numeric, 2)::double precision as similarity
    from public.prayer_face_templates t
    join public.students s on s.id = t.student_id
    where s.is_active and t.model_version = 'human-3.3.6-faceres'
      and (p_prayer_period <> 'asr' or s.gender = 'หญิง')
      and extensions.vector_dims(t.embedding) = extensions.vector_dims(p_embedding)
    order by t.embedding <-> p_embedding asc
    limit 2
  loop
    v_index := v_index + 1;
    if v_index = 1 then v_best := v_row;
    else v_second_similarity := v_row.similarity;
    end if;
  end loop;

  if v_index = 0 then return jsonb_build_object('matched', false); end if;
  if v_best.similarity < 0.76 or (v_second_similarity is not null and v_best.similarity - v_second_similarity < 0.08) then
    return jsonb_build_object('matched', false);
  end if;
  return jsonb_build_object('matched', true, 'student', jsonb_build_object(
    'id', v_best.id, 'student_code', v_best.student_code, 'full_name', v_best.full_name,
    'main_room', v_best.main_room, 'image_url', v_best.image_url
  ), 'similarity', v_best.similarity);
end $$;
revoke all on function public.prayer_face_match_candidate(extensions.vector, text) from public, anon;
grant execute on function public.prayer_face_match_candidate(extensions.vector, text) to authenticated;
