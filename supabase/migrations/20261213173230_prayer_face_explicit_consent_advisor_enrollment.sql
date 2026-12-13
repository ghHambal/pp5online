-- Explicit, versioned consent and current-advisor-only face enrollment.
create table public.prayer_face_consents (
  student_id integer primary key references public.students(id) on delete cascade,
  consent_version text not null,
  consent_text text not null,
  subject_basis text not null check (subject_basis in ('adult_self', 'minor_guardian')),
  student_assent boolean not null default false,
  guardian_confirmed boolean not null default false,
  guardian_name text,
  guardian_relationship text,
  evidence_method text,
  evidence_reference text,
  is_active boolean not null default true,
  consented_by_profile_id uuid not null references public.profiles(id),
  consented_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  withdrawn_at timestamptz,
  check ((subject_basis = 'adult_self' and student_assent)
      or (subject_basis = 'minor_guardian' and guardian_confirmed
          and nullif(btrim(guardian_name), '') is not null
          and nullif(btrim(guardian_relationship), '') is not null))
);
alter table public.prayer_face_consents enable row level security;
revoke all on public.prayer_face_consents from public, anon, authenticated;

create table public.prayer_face_consent_audit (
  id bigint generated always as identity primary key,
  student_id integer references public.students(id) on delete set null,
  actor_profile_id uuid not null references public.profiles(id),
  action text not null check (action in ('consent_granted', 'consent_withdrawn')),
  consent_version text not null,
  consent_text text not null,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index prayer_face_consent_audit_student_created_idx
  on public.prayer_face_consent_audit(student_id, created_at desc);
alter table public.prayer_face_consent_audit enable row level security;
revoke all on public.prayer_face_consent_audit from public, anon, authenticated;

-- Permission is derived from the current PP5 advisor assignment, including religion_room.
create or replace function public.prayer_face_can_enroll(p_student_id integer)
returns boolean
language sql stable security definer
set search_path = pg_catalog, public
as $$
  select auth.uid() is not null and exists (
    select 1 from public.students s
    where s.id = p_student_id
      and (
        public.asr_prayer_is_admin()
        or s.profile_id = auth.uid()
        or exists (
          select 1
          from public.homeroom_teachers h
          join public.teachers t on t.id = h.teacher_id
          where t.profile_id = auth.uid()
            and s.is_active
            and coalesce(t.staff_type, '') <> 'ลาออก'
            and h.academic_year = (select nullif(value, '')::integer from public.system_config where key = 'academicYear' limit 1)
            and h.semester = (select nullif(value, '')::integer from public.system_config where key = 'semester' limit 1)
            and ((h.category = 'สามัญ' and h.main_room = s.main_room)
              or (h.category = 'ศาสนา' and h.main_room = s.religion_room))
        )
      )
  );
$$;
revoke all on function public.prayer_face_can_enroll(integer) from public, anon, authenticated;

create or replace function public.prayer_face_enrollment_status(p_student_id integer)
returns jsonb
language plpgsql stable security definer
set search_path = pg_catalog, public
as $$
declare v_consent public.prayer_face_consents%rowtype;
begin
  if auth.uid() is null then raise exception 'authentication required' using errcode = '42501'; end if;
  if not public.prayer_face_can_enroll(p_student_id) then raise exception 'ดูแลนักเรียนคนนี้ไม่ได้ หรือไม่ได้เป็นครูที่ปรึกษาปัจจุบัน' using errcode = '42501'; end if;
  select * into v_consent from public.prayer_face_consents where student_id = p_student_id;
  return jsonb_build_object(
    'student_id', p_student_id,
    'consent_active', coalesce(v_consent.is_active, false),
    'consent_version', v_consent.consent_version,
    'consented_at', v_consent.consented_at,
    'consented_by_profile_id', v_consent.consented_by_profile_id,
    'subject_basis', v_consent.subject_basis,
    'has_template', exists(select 1 from public.prayer_face_templates t where t.student_id = p_student_id),
    'has_current_template', exists(select 1 from public.prayer_face_templates t where t.student_id = p_student_id and t.model_version = 'opencv-yunet-sface-int8-2021dec-v1' and extensions.vector_dims(t.embedding) = 128)
  );
end;
$$;
revoke all on function public.prayer_face_enrollment_status(integer) from public, anon;
grant execute on function public.prayer_face_enrollment_status(integer) to authenticated;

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
    'has_template', t.student_id is not null,
    'has_current_template', t.model_version = 'opencv-yunet-sface-int8-2021dec-v1',
    'has_consent', coalesce(c.is_active, false)
  ) order by s.full_name), '[]'::jsonb)
  into v_result
  from (
    select st.* from public.students st
    where st.is_active and (st.full_name ilike '%' || v_query || '%' or st.student_code ilike '%' || v_query || '%')
      and (public.asr_prayer_is_admin() or exists (
        select 1 from public.prayer_face_enrollment_access a
        where a.profile_id = v_uid and a.main_room in (st.main_room, st.religion_room)
      ))
    order by st.full_name limit 50
  ) s
  left join public.prayer_face_templates t on t.student_id = s.id
  left join public.prayer_face_consents c on c.student_id = s.id;
  return v_result;
end;
$$;
revoke all on function public.prayer_face_enrollment_students(text) from public, anon;
grant execute on function public.prayer_face_enrollment_students(text) to authenticated;

create or replace function public.prayer_face_consent_history(p_student_id integer)
returns jsonb language plpgsql stable security definer set search_path = pg_catalog, public as $$
declare v_history jsonb;
begin
  if auth.uid() is null then raise exception 'authentication required' using errcode = '42501'; end if;
  if not public.prayer_face_can_enroll(p_student_id) then raise exception 'ไม่มีสิทธิ์ดูหลักฐานของนักเรียนคนนี้' using errcode = '42501'; end if;
  select coalesce(jsonb_agg(jsonb_build_object(
    'action', e.action, 'created_at', e.created_at, 'consent_version', e.consent_version,
    'consent_text', e.consent_text, 'actor_profile_id', e.actor_profile_id,
    'actor_name', coalesce(t.full_name, s.full_name, e.actor_profile_id::text), 'details', e.details
  ) order by e.created_at desc), '[]'::jsonb) into v_history
  from (
    select * from public.prayer_face_consent_audit where student_id = p_student_id order by created_at desc limit 50
  ) e
  left join public.teachers t on t.profile_id = e.actor_profile_id
  left join public.students s on s.profile_id = e.actor_profile_id;
  return v_history;
end;
$$;
revoke all on function public.prayer_face_consent_history(integer) from public, anon;
grant execute on function public.prayer_face_consent_history(integer) to authenticated;

create or replace function public.prayer_face_record_consent(
  p_student_id integer,
  p_consent_version text,
  p_subject_basis text,
  p_student_assent boolean,
  p_guardian_confirmed boolean,
  p_guardian_name text,
  p_guardian_relationship text,
  p_evidence_method text,
  p_evidence_reference text
)
returns jsonb
language plpgsql security definer
set search_path = pg_catalog, public
as $$
declare
  v_uid uuid := auth.uid();
  v_is_student boolean;
  v_is_staff boolean;
  v_actor_type text;
  v_method text := nullif(btrim(p_evidence_method), '');
  v_reference text := nullif(btrim(p_evidence_reference), '');
  v_guardian_name text := nullif(btrim(p_guardian_name), '');
  v_guardian_relationship text := nullif(btrim(p_guardian_relationship), '');
  v_consent_text constant text := 'ยินยอมให้ระบบสร้างและใช้แม่แบบตัวเลขจากใบหน้า เพื่อยืนยันการเข้าร่วมละหมาดดุฮรีและอัศรีเท่านั้น ระบบประมวลผลภาพจากกล้องบนอุปกรณ์และไม่เก็บภาพหรือวิดีโอ แม่แบบใช้จับคู่กับบัญชีนักเรียนเพื่อบันทึกการเข้าร่วม โดยครูที่ปรึกษา ผู้มีสิทธิ์ หรือเจ้าของบัญชีนักเรียนที่ลงทะเบียนด้วยตนเอง หากไม่ยินยอมยังใช้ QR Code หรือวิธีบันทึกอื่นได้ และสามารถถอนความยินยอมได้จากโปรไฟล์หรือแจ้งครูที่ปรึกษา แม่แบบจะเก็บตราบที่ความยินยอมมีผลและยังใช้วัตถุประสงค์นี้ ส่วนประวัติการให้/ถอนเก็บตามระยะเวลาที่โรงเรียนกำหนดเพื่อการตรวจสอบ';
begin
  if v_uid is null then raise exception 'authentication required' using errcode = '42501'; end if;
  if p_consent_version is distinct from '2026-12-face-consent-v1' then raise exception 'รุ่นข้อความขอความยินยอมไม่ถูกต้อง'; end if;
  if not public.prayer_face_can_enroll(p_student_id) then raise exception 'ไม่มีสิทธิ์จัดการข้อมูลใบหน้าในห้องนี้' using errcode = '42501'; end if;
  if not exists(select 1 from public.students where id = p_student_id and is_active) then raise exception 'นักเรียนพ้นสภาพใช้งานแล้ว ไม่สามารถลงทะเบียนแม่แบบใหม่ได้'; end if;
  select exists(select 1 from public.students where id = p_student_id and profile_id = v_uid) into v_is_student;
  v_is_staff := not v_is_student;
  v_actor_type := case when v_is_student then 'student' when public.asr_prayer_is_admin() then 'admin' else 'advisor' end;

  if p_subject_basis is null or p_subject_basis not in ('adult_self', 'minor_guardian') then raise exception 'เลือกฐานความยินยอมไม่ถูกต้อง'; end if;
  if length(coalesce(v_guardian_name, '')) > 120 or length(coalesce(v_guardian_relationship, '')) > 80 or length(coalesce(v_reference, '')) > 240 then
    raise exception 'ข้อมูลหลักฐานความยินยอมยาวเกินกำหนด';
  end if;
  if p_subject_basis = 'adult_self' and p_student_assent is distinct from true then
    raise exception 'ต้องมีการยืนยันความยินยอมโดยชัดแจ้งจากนักเรียน';
  end if;
  if p_subject_basis = 'minor_guardian' then
    if p_guardian_confirmed is distinct from true or v_guardian_name is null or v_guardian_relationship is null then
      raise exception 'ผู้เยาว์ต้องมีการยืนยันจากผู้ใช้อำนาจปกครอง พร้อมชื่อและความสัมพันธ์';
    end if;
    if v_is_staff and (v_method is null or v_method not in ('signed_school_form', 'school_channel') or v_reference is null) then
      raise exception 'ครูต้องบันทึกชนิดและข้อมูลอ้างอิงหลักฐานผู้ปกครองที่โรงเรียนตรวจสอบได้';
    end if;
    if not v_is_staff and v_method is distinct from 'guardian_present_student_profile' then
      raise exception 'กรุณาให้ผู้ปกครองเป็นผู้ยืนยันผ่านโปรไฟล์นักเรียน';
    end if;
  elsif p_guardian_confirmed is true or v_guardian_name is not null or v_guardian_relationship is not null then
    raise exception 'ข้อมูลผู้ปกครองไม่จำเป็นเมื่อเลือกฐานยินยอมด้วยตนเอง';
  end if;

  -- A fresh explicit consent requires a fresh capture; prior templates are not silently reactivated.
  delete from public.prayer_face_templates where student_id = p_student_id;
  insert into public.prayer_face_consents(
    student_id, consent_version, consent_text, subject_basis, student_assent,
    guardian_confirmed, guardian_name, guardian_relationship, evidence_method,
    evidence_reference, is_active, consented_by_profile_id, consented_at, updated_at, withdrawn_at
  ) values (
    p_student_id, p_consent_version, v_consent_text, p_subject_basis, coalesce(p_student_assent, false),
    coalesce(p_guardian_confirmed, false), v_guardian_name, v_guardian_relationship, v_method,
    v_reference, true, v_uid, now(), now(), null
  ) on conflict (student_id) do update set
    consent_version = excluded.consent_version, consent_text = excluded.consent_text,
    subject_basis = excluded.subject_basis, student_assent = excluded.student_assent,
    guardian_confirmed = excluded.guardian_confirmed, guardian_name = excluded.guardian_name,
    guardian_relationship = excluded.guardian_relationship, evidence_method = excluded.evidence_method,
    evidence_reference = excluded.evidence_reference, is_active = true,
    consented_by_profile_id = excluded.consented_by_profile_id,
    consented_at = excluded.consented_at, updated_at = excluded.updated_at, withdrawn_at = null;
  insert into public.prayer_face_consent_audit(student_id, actor_profile_id, action, consent_version, consent_text, details)
  values (p_student_id, v_uid, 'consent_granted', p_consent_version, v_consent_text,
    jsonb_build_object('actor_type', v_actor_type, 'subject_basis', p_subject_basis,
      'student_assent', coalesce(p_student_assent, false), 'guardian_confirmed', coalesce(p_guardian_confirmed, false),
      'guardian_name', v_guardian_name, 'guardian_relationship', v_guardian_relationship,
      'evidence_method', v_method, 'evidence_reference', v_reference,
      'source', case when v_is_student then 'student_profile' else 'advisor_or_admin' end));
  return jsonb_build_object('consent_active', true, 'fresh_face_capture_required', true);
end;
$$;
revoke all on function public.prayer_face_record_consent(integer, text, text, boolean, boolean, text, text, text, text) from public, anon;
grant execute on function public.prayer_face_record_consent(integer, text, text, boolean, boolean, text, text, text, text) to authenticated;

create or replace function public.prayer_face_withdraw_consent(
  p_student_id integer,
  p_guardian_confirmed boolean default false,
  p_guardian_name text default null,
  p_guardian_relationship text default null
)
returns void language plpgsql security definer set search_path = pg_catalog, public as $$
declare v_uid uuid := auth.uid(); v_consent public.prayer_face_consents%rowtype;
  v_guardian_name text := nullif(btrim(p_guardian_name), '');
  v_guardian_relationship text := nullif(btrim(p_guardian_relationship), '');
begin
  if v_uid is null then raise exception 'authentication required' using errcode = '42501'; end if;
  if not exists(select 1 from public.students where id = p_student_id and profile_id = v_uid) then
    raise exception 'ถอนความยินยอมได้จากบัญชีนักเรียนเจ้าของข้อมูลเท่านั้น' using errcode = '42501';
  end if;
  select * into v_consent from public.prayer_face_consents where student_id = p_student_id and is_active for update;
  if not found then return; end if;
  if v_consent.subject_basis = 'minor_guardian' and (p_guardian_confirmed is distinct from true or v_guardian_name is null or v_guardian_relationship is null) then
    raise exception 'การถอนของผู้เยาว์ต้องมีผู้ปกครองยืนยัน พร้อมชื่อและความสัมพันธ์';
  end if;
  if length(coalesce(v_guardian_name, '')) > 120 or length(coalesce(v_guardian_relationship, '')) > 80 then
    raise exception 'ข้อมูลผู้ปกครองยาวเกินกำหนด';
  end if;
  update public.prayer_face_consents set is_active = false, withdrawn_at = now(), updated_at = now() where student_id = p_student_id;
  delete from public.prayer_face_templates where student_id = p_student_id;
  insert into public.prayer_face_consent_audit(student_id, actor_profile_id, action, consent_version, consent_text, details)
  values (p_student_id, v_uid, 'consent_withdrawn', v_consent.consent_version, v_consent.consent_text,
    jsonb_build_object('actor_type', 'student', 'subject_basis', v_consent.subject_basis,
      'guardian_confirmed', coalesce(p_guardian_confirmed,false), 'guardian_name', v_guardian_name,
      'guardian_relationship', v_guardian_relationship, 'removed_face_template', true));
end;
$$;
revoke all on function public.prayer_face_withdraw_consent(integer, boolean, text, text) from public, anon;
grant execute on function public.prayer_face_withdraw_consent(integer, boolean, text, text) to authenticated;

create or replace function public.prayer_face_save_template(
  p_student_id integer, p_embedding extensions.vector, p_model_version text, p_enrollment_confirmed boolean
)
returns jsonb language plpgsql security definer set search_path = pg_catalog, public, extensions as $$
declare v_uid uuid := auth.uid(); v_existed boolean;
begin
  if v_uid is null then raise exception 'authentication required' using errcode = '42501'; end if;
  if not public.prayer_face_can_enroll(p_student_id) then raise exception 'ไม่มีสิทธิ์ลงทะเบียนใบหน้าให้นักเรียนคนนี้' using errcode = '42501'; end if;
  if not exists(select 1 from public.prayer_face_consents where student_id = p_student_id and is_active) then
    raise exception 'ยังไม่มีความยินยอมที่ใช้งานได้ กรุณาบันทึกความยินยอมก่อนลงทะเบียน';
  end if;
  if p_enrollment_confirmed is distinct from true then raise exception 'ยืนยันการลงทะเบียนก่อนบันทึก'; end if;
  if p_embedding is null or extensions.vector_dims(p_embedding) <> 128 then raise exception 'แม่แบบ SFace ต้องมี 128 ค่า'; end if;
  if p_model_version is distinct from 'opencv-yunet-sface-int8-2021dec-v1' then raise exception 'รุ่นโมเดลใบหน้าไม่รองรับ'; end if;
  if not exists(select 1 from public.students where id = p_student_id and is_active) then raise exception 'ไม่พบนักเรียนที่กำลังศึกษาอยู่'; end if;
  select exists(select 1 from public.prayer_face_templates where student_id = p_student_id) into v_existed;
  insert into public.prayer_face_templates(student_id, embedding, model_version, enrollment_confirmed, enrolled_by_profile_id, enrolled_at, updated_at)
  values (p_student_id, p_embedding, p_model_version, true, v_uid, now(), now())
  on conflict(student_id) do update set embedding = excluded.embedding, model_version = excluded.model_version,
    enrollment_confirmed = true, enrolled_by_profile_id = excluded.enrolled_by_profile_id, enrolled_at = now(), updated_at = now();
  insert into public.prayer_face_audit_logs(actor_profile_id, student_id, action, details)
  values (v_uid, p_student_id, case when v_existed then 'updated' else 'enrolled' end,
    jsonb_build_object('model_version', p_model_version, 'consent_version', (select consent_version from public.prayer_face_consents where student_id = p_student_id)));
  return jsonb_build_object('student_id', p_student_id, 'updated', v_existed);
end $$;
revoke all on function public.prayer_face_save_template(integer, extensions.vector, text, boolean) from public, anon;
grant execute on function public.prayer_face_save_template(integer, extensions.vector, text, boolean) to authenticated;

-- Both server matching and local template preload must ignore students without active consent.
create or replace function public.prayer_face_get_match_templates(p_offset integer default 0, p_limit integer default 500)
returns table (student_id integer, student_code text, full_name text, main_room text, image_url text, embedding jsonb)
language plpgsql stable security definer set search_path = pg_catalog, public, extensions as $$
begin
  if auth.uid() is null then raise exception 'authentication required' using errcode = '42501'; end if;
  if not public.prayer_face_is_scanner() then raise exception 'บัญชีนี้ไม่มีสิทธิ์ใช้กล้องสแกนละหมาด' using errcode = '42501'; end if;
  if p_offset is null or p_offset < 0 or p_limit is null or p_limit < 1 or p_limit > 500 then raise exception 'ช่วงข้อมูลแม่แบบใบหน้าไม่ถูกต้อง'; end if;
  return query select s.id, s.student_code, s.full_name, s.main_room, s.image_url, t.embedding::text::jsonb
    from public.prayer_face_templates t join public.students s on s.id = t.student_id
    join public.prayer_face_consents c on c.student_id = s.id and c.is_active
    where s.is_active and t.model_version = 'opencv-yunet-sface-int8-2021dec-v1'
      and extensions.vector_dims(t.embedding) = 128
    order by t.student_id offset p_offset limit p_limit;
end;
$$;
revoke all on function public.prayer_face_get_match_templates(integer, integer) from public, anon;
grant execute on function public.prayer_face_get_match_templates(integer, integer) to authenticated;

create or replace function public.prayer_face_match_candidates(p_embeddings jsonb, p_prayer_period text)
returns jsonb language plpgsql security definer set search_path = pg_catalog, public, extensions as $$
declare
  v_uid uuid := auth.uid(); v_item jsonb; v_position bigint; v_vector_text text; v_embedding extensions.vector;
  v_best jsonb; v_second_similarity double precision; v_rank integer; v_face jsonb;
  v_similarity double precision; v_reason text; v_results jsonb := '[]'::jsonb; v_used_ids jsonb := '[]'::jsonb;
begin
  if v_uid is null then raise exception 'authentication required' using errcode = '42501'; end if;
  if p_prayer_period is null or p_prayer_period not in ('dhuhr', 'asr') then raise exception 'ช่วงละหมาดไม่ถูกต้อง'; end if;
  if not public.prayer_face_is_scanner() then raise exception 'บัญชีนี้ไม่มีสิทธิ์ใช้กล้องสแกนละหมาด' using errcode = '42501'; end if;
  if jsonb_typeof(p_embeddings) <> 'array' or jsonb_array_length(p_embeddings) > 12 then raise exception 'ข้อมูลใบหน้าไม่ถูกต้องหรือมีจำนวนเกินกำหนด'; end if;
  for v_item, v_position in select value, ordinality from jsonb_array_elements(p_embeddings) with ordinality loop
    if jsonb_typeof(v_item) <> 'array' or jsonb_array_length(v_item) <> 128
       or exists(select 1 from jsonb_array_elements(v_item) as elements(value) where jsonb_typeof(elements.value) <> 'number') then
      v_results := v_results || jsonb_build_array(jsonb_build_object('face_index', v_position - 1, 'matched', false, 'reason', 'invalid_embedding')); continue;
    end if;
    select '[' || string_agg(elements.value, ',') || ']' into v_vector_text from jsonb_array_elements_text(v_item) as elements(value);
    begin v_embedding := v_vector_text::extensions.vector;
    exception when others then v_results := v_results || jsonb_build_array(jsonb_build_object('face_index', v_position - 1, 'matched', false, 'reason', 'invalid_embedding')); continue; end;
    v_rank := 0; v_best := null; v_second_similarity := null;
    for v_face in
      select jsonb_build_object('id', matched.id, 'student_code', matched.student_code, 'full_name', matched.full_name,
        'main_room', matched.main_room, 'image_url', matched.image_url, 'similarity', matched.similarity)
      from (
        select s.id, s.student_code, s.full_name, s.main_room, s.image_url,
          (1 - (t.embedding <=> v_embedding))::double precision as similarity
        from public.prayer_face_templates t join public.students s on s.id = t.student_id
        join public.prayer_face_consents c on c.student_id = s.id and c.is_active
        where s.is_active and t.model_version = 'opencv-yunet-sface-int8-2021dec-v1' and extensions.vector_dims(t.embedding) = 128
        order by t.embedding <=> v_embedding limit 2
      ) matched
    loop
      v_rank := v_rank + 1;
      if v_rank = 1 then v_best := v_face; else v_second_similarity := (v_face->>'similarity')::double precision; end if;
    end loop;
    if v_rank = 0 or v_best is null then v_results := v_results || jsonb_build_array(jsonb_build_object('face_index', v_position - 1, 'matched', false, 'reason', 'no_template')); continue; end if;
    v_similarity := (v_best->>'similarity')::double precision;
    v_reason := case when v_used_ids ? (v_best->>'id') then 'duplicate_match'
      when v_second_similarity is not null and v_similarity - v_second_similarity < 0.08 then 'ambiguous'
      when v_similarity < 0.363 then 'low_similarity' else null end;
    if v_reason is not null then v_results := v_results || jsonb_build_array(jsonb_build_object('face_index', v_position - 1, 'matched', false, 'similarity', v_similarity, 'reason', v_reason)); continue; end if;
    v_used_ids := v_used_ids || jsonb_build_array(v_best->>'id');
    v_results := v_results || jsonb_build_array(jsonb_build_object('face_index', v_position - 1, 'matched', true, 'student', v_best, 'similarity', v_similarity));
  end loop;
  return v_results;
end;
$$;
revoke all on function public.prayer_face_match_candidates(jsonb, text) from public, anon;
grant execute on function public.prayer_face_match_candidates(jsonb, text) to authenticated;

-- Keep the legacy RPC compatible while routing it through the consent-filtered batch matcher.
create or replace function public.prayer_face_match_candidate(p_embedding extensions.vector, p_prayer_period text)
returns jsonb language plpgsql security definer set search_path = pg_catalog, public, extensions as $$
declare v_result jsonb;
begin
  if p_embedding is null then return jsonb_build_object('matched', false, 'reason', 'invalid_embedding'); end if;
  select result into v_result
  from jsonb_array_elements(public.prayer_face_match_candidates(
    jsonb_build_array(p_embedding::text::jsonb), p_prayer_period
  )) as items(result)
  limit 1;
  return coalesce(v_result, jsonb_build_object('matched', false, 'reason', 'no_template'));
end;
$$;
revoke all on function public.prayer_face_match_candidate(extensions.vector, text) from public, anon;
grant execute on function public.prayer_face_match_candidate(extensions.vector, text) to authenticated;

create or replace function public.prayer_face_verify_template(p_student_id integer, p_embedding extensions.vector)
returns jsonb language plpgsql security definer set search_path = pg_catalog, public, extensions as $$
declare v_row record; v_best_student_id integer; v_best_similarity double precision; v_best_distance double precision;
  v_second_similarity double precision; v_second_distance double precision; v_rank integer := 0;
begin
  if auth.uid() is null then raise exception 'authentication required' using errcode = '42501'; end if;
  if not public.prayer_face_can_enroll(p_student_id) then raise exception 'ไม่มีสิทธิ์ทดสอบแม่แบบใบหน้าในห้องนี้' using errcode = '42501'; end if;
  if not exists(select 1 from public.prayer_face_consents where student_id=p_student_id and is_active) then return jsonb_build_object('matched', false, 'reason', 'consent_required'); end if;
  if p_embedding is null or extensions.vector_dims(p_embedding) <> 128 then return jsonb_build_object('matched', false, 'reason', 'invalid_embedding'); end if;
  for v_row in
    select t.student_id, (1 - (t.embedding <=> p_embedding))::double precision as similarity,
      (t.embedding <=> p_embedding)::double precision as distance
    from public.prayer_face_templates t join public.students s on s.id=t.student_id
    join public.prayer_face_consents c on c.student_id=s.id and c.is_active
    where s.is_active and t.model_version='opencv-yunet-sface-int8-2021dec-v1' and extensions.vector_dims(t.embedding)=128
    order by t.embedding <=> p_embedding limit 2
  loop
    v_rank:=v_rank+1;
    if v_rank=1 then v_best_student_id:=v_row.student_id; v_best_similarity:=v_row.similarity; v_best_distance:=v_row.distance;
    else v_second_similarity:=v_row.similarity; v_second_distance:=v_row.distance; end if;
  end loop;
  if v_rank=0 then return jsonb_build_object('matched',false,'reason','no_active_template'); end if;
  if v_best_student_id<>p_student_id then return jsonb_build_object('matched',false,'reason','different_student','similarity',v_best_similarity,'distance',v_best_distance,'second_similarity',v_second_similarity,'second_distance',v_second_distance); end if;
  if v_best_similarity<0.363 then return jsonb_build_object('matched',false,'reason','below_threshold','similarity',v_best_similarity,'distance',v_best_distance,'second_similarity',v_second_similarity,'second_distance',v_second_distance); end if;
  if v_second_similarity is not null and v_best_similarity-v_second_similarity<0.08 then return jsonb_build_object('matched',false,'reason','ambiguous','similarity',v_best_similarity,'distance',v_best_distance,'second_similarity',v_second_similarity,'second_distance',v_second_distance); end if;
  return jsonb_build_object('matched',true,'reason','matched','similarity',v_best_similarity,'distance',v_best_distance,'second_similarity',v_second_similarity,'second_distance',v_second_distance);
end; $$;
revoke all on function public.prayer_face_verify_template(integer, extensions.vector) from public, anon;
grant execute on function public.prayer_face_verify_template(integer, extensions.vector) to authenticated;
