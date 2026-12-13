-- Reuse consented face templates across specifically disclosed PP5 scan purposes.
-- Face embeddings stay server-side for these non-prayer identification flows.

alter table public.prayer_face_consents
  add column if not exists purpose_scopes text[] not null default array['prayer_attendance']::text[];
update public.prayer_face_consents
set purpose_scopes = array['prayer_attendance']::text[]
where coalesce(cardinality(purpose_scopes), 0) = 0;

create or replace function public.prayer_face_enrollment_status(p_student_id integer)
returns jsonb language plpgsql stable security definer set search_path = pg_catalog, public, extensions as $$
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
    'purpose_scopes', coalesce(v_consent.purpose_scopes, array['prayer_attendance']::text[]),
    'has_template', exists(select 1 from public.prayer_face_templates t where t.student_id = p_student_id),
    'has_current_template', exists(select 1 from public.prayer_face_templates t where t.student_id = p_student_id and t.model_version = 'opencv-yunet-sface-int8-2021dec-v1' and extensions.vector_dims(t.embedding) = 128)
  );
end;
$$;

-- New consent version names every use. Old clients may continue to enroll for prayer only,
-- but cannot grant any of the newly disclosed purposes through the legacy RPC.
create or replace function public.prayer_face_record_consent_v2(
  p_student_id integer,
  p_consent_version text,
  p_purpose_scopes text[],
  p_subject_basis text,
  p_student_assent boolean,
  p_guardian_confirmed boolean,
  p_guardian_name text,
  p_guardian_relationship text,
  p_evidence_method text,
  p_evidence_reference text
)
returns jsonb language plpgsql security definer set search_path = pg_catalog, public as $$
declare
  v_uid uuid := auth.uid(); v_is_student boolean; v_is_staff boolean; v_actor_type text;
  v_scopes text[]; v_method text := nullif(btrim(p_evidence_method), '');
  v_reference text := nullif(btrim(p_evidence_reference), '');
  v_guardian_name text := nullif(btrim(p_guardian_name), '');
  v_guardian_relationship text := nullif(btrim(p_guardian_relationship), '');
  v_consent_text constant text := 'ยินยอมให้ระบบสร้างและใช้แม่แบบตัวเลขจากใบหน้า เพื่อระบุตัวนักเรียนในวัตถุประสงค์ที่เลือก ได้แก่ เช็คชื่อและบันทึกการมาเรียน, ตรวจการออกนอกห้อง, เลือกรายชื่อก่อนบันทึกคะแนน, เช็คชื่อกิจกรรมสภาและ YLA, เช็คชื่อกิจกรรมและกีฬา, บันทึกหรือค้นหารายการชำระเงิน/เงินออม และเช็คอินกีฬา/ฟุตซอล ระบบประมวลผลภาพจากกล้องบนอุปกรณ์และไม่เก็บภาพหรือวิดีโอ ใช้แม่แบบเฉพาะในขอบเขตรายชื่อและสิทธิ์ของงานนั้น ไม่ใช้แทนการยืนยันคะแนนหรือรายการเงิน หากไม่ยินยอมยังใช้ QR Code หรือวิธีบันทึกอื่นได้ ถอนความยินยอมได้จากโปรไฟล์หรือแจ้งครูที่ปรึกษา แม่แบบจะใช้เฉพาะวัตถุประสงค์ที่เลือกและเก็บตราบที่ความยินยอมยังมีผล ส่วนประวัติการให้/ถอนเก็บตามระยะเวลาที่โรงเรียนกำหนดเพื่อการตรวจสอบ';
  v_valid_scopes constant text[] := array['prayer_attendance','class_attendance','grade_selection','room_leave','sports_attendance','sports_transactions','council_attendance','council_savings','council_yla_attendance','futsal_attendance','futsal_match_attendance','futsal_event_attendance']::text[];
begin
  if v_uid is null then raise exception 'authentication required' using errcode = '42501'; end if;
  if p_consent_version is distinct from '2026-12-face-consent-v2' then raise exception 'รุ่นข้อความขอความยินยอมไม่ถูกต้อง'; end if;
  if not public.prayer_face_can_enroll(p_student_id) then raise exception 'ไม่มีสิทธิ์จัดการข้อมูลใบหน้าในห้องนี้' using errcode = '42501'; end if;
  if not exists(select 1 from public.students where id = p_student_id and is_active) then raise exception 'นักเรียนพ้นสภาพใช้งานแล้ว ไม่สามารถลงทะเบียนแม่แบบใหม่ได้'; end if;
  if coalesce(cardinality(p_purpose_scopes),0) < 1 or coalesce(cardinality(p_purpose_scopes),0) > cardinality(v_valid_scopes)
    or exists(select 1 from unnest(p_purpose_scopes) x where not x = any(v_valid_scopes))
    or cardinality(p_purpose_scopes) <> (select count(distinct x) from unnest(p_purpose_scopes) x) then
    raise exception 'เลือกวัตถุประสงค์ใบหน้าไม่ถูกต้อง';
  end if;
  v_scopes := (select array_agg(x order by x) from unnest(p_purpose_scopes) x);
  select exists(select 1 from public.students where id = p_student_id and profile_id = v_uid) into v_is_student;
  v_is_staff := not v_is_student;
  v_actor_type := case when v_is_student then 'student' when public.asr_prayer_is_admin() then 'admin' else 'advisor' end;
  if p_subject_basis is null or p_subject_basis not in ('adult_self','minor_guardian') then raise exception 'เลือกฐานความยินยอมไม่ถูกต้อง'; end if;
  if length(coalesce(v_guardian_name,'')) > 120 or length(coalesce(v_guardian_relationship,'')) > 80 or length(coalesce(v_reference,'')) > 240 then raise exception 'ข้อมูลหลักฐานความยินยอมยาวเกินกำหนด'; end if;
  if p_subject_basis = 'adult_self' and p_student_assent is distinct from true then raise exception 'ต้องมีการยืนยันความยินยอมโดยชัดแจ้งจากนักเรียน'; end if;
  if p_subject_basis = 'minor_guardian' then
    if p_guardian_confirmed is distinct from true or v_guardian_name is null or v_guardian_relationship is null then raise exception 'ผู้เยาว์ต้องมีการยืนยันจากผู้ใช้อำนาจปกครอง พร้อมชื่อและความสัมพันธ์'; end if;
    if v_is_staff and (v_method is null or v_method not in ('signed_school_form','school_channel') or v_reference is null) then raise exception 'ครูต้องบันทึกชนิดและข้อมูลอ้างอิงหลักฐานผู้ปกครองที่โรงเรียนตรวจสอบได้'; end if;
    if not v_is_staff and v_method is distinct from 'guardian_present_student_profile' then raise exception 'กรุณาให้ผู้ปกครองเป็นผู้ยืนยันผ่านโปรไฟล์นักเรียน'; end if;
  elsif p_guardian_confirmed is true or v_guardian_name is not null or v_guardian_relationship is not null then raise exception 'ข้อมูลผู้ปกครองไม่จำเป็นเมื่อเลือกฐานยินยอมด้วยตนเอง'; end if;

  delete from public.prayer_face_templates where student_id = p_student_id;
  insert into public.prayer_face_consents(
    student_id, consent_version, consent_text, subject_basis, student_assent, guardian_confirmed,
    guardian_name, guardian_relationship, evidence_method, evidence_reference, purpose_scopes,
    is_active, consented_by_profile_id, consented_at, updated_at, withdrawn_at
  ) values (
    p_student_id, p_consent_version, v_consent_text, p_subject_basis, coalesce(p_student_assent,false),
    coalesce(p_guardian_confirmed,false),v_guardian_name,v_guardian_relationship,v_method,v_reference,v_scopes,
    true,v_uid,now(),now(),null
  ) on conflict(student_id) do update set
    consent_version=excluded.consent_version, consent_text=excluded.consent_text,
    subject_basis=excluded.subject_basis, student_assent=excluded.student_assent,
    guardian_confirmed=excluded.guardian_confirmed, guardian_name=excluded.guardian_name,
    guardian_relationship=excluded.guardian_relationship, evidence_method=excluded.evidence_method,
    evidence_reference=excluded.evidence_reference,purpose_scopes=excluded.purpose_scopes,
    is_active=true,consented_by_profile_id=excluded.consented_by_profile_id,
    consented_at=excluded.consented_at,updated_at=excluded.updated_at,withdrawn_at=null;
  insert into public.prayer_face_consent_audit(student_id,actor_profile_id,action,consent_version,consent_text,details)
  values(p_student_id,v_uid,'consent_granted',p_consent_version,v_consent_text,
    jsonb_build_object('actor_type',v_actor_type,'subject_basis',p_subject_basis,'purpose_scopes',v_scopes,
      'student_assent',coalesce(p_student_assent,false),'guardian_confirmed',coalesce(p_guardian_confirmed,false),
      'guardian_name',v_guardian_name,'guardian_relationship',v_guardian_relationship,
      'evidence_method',v_method,'evidence_reference',v_reference,'source',case when v_is_student then 'student_profile' else 'advisor_or_admin' end));
  return jsonb_build_object('consent_active',true,'purpose_scopes',v_scopes,'fresh_face_capture_required',true);
end;
$$;
revoke all on function public.prayer_face_record_consent_v2(integer,text,text[],text,boolean,boolean,text,text,text,text) from public,anon;
grant execute on function public.prayer_face_record_consent_v2(integer,text,text[],text,boolean,boolean,text,text,text,text) to authenticated;

-- Authorized, roster-scoped server matching. Only a match result leaves the database;
-- face vectors and templates are never downloaded to non-prayer scanner screens.
create or replace function public.prayer_face_match_scan_roster(
  p_embedding jsonb,
  p_purpose text,
  p_context_kind text,
  p_context_key text,
  p_candidate_student_ids integer[]
)
returns jsonb language plpgsql security definer set search_path = pg_catalog, public, extensions as $$
declare
  v_uid uuid := auth.uid(); v_context_id bigint; v_context_uuid uuid;
  v_best record; v_second double precision; v_count integer;
begin
  if v_uid is null then raise exception 'authentication required' using errcode='42501'; end if;
  if p_purpose is null or p_purpose not in ('class_attendance','grade_selection','room_leave','sports_attendance','sports_transactions','council_attendance','council_savings','council_yla_attendance','futsal_attendance','futsal_match_attendance','futsal_event_attendance','prayer_attendance') then raise exception 'วัตถุประสงค์สแกนใบหน้าไม่ถูกต้อง'; end if;
  if (p_purpose in ('class_attendance','grade_selection','room_leave') and p_context_kind is distinct from 'class')
    or (p_purpose in ('sports_attendance','sports_transactions') and p_context_kind is distinct from 'advisor_room')
    or (p_purpose in ('council_attendance','council_savings') and p_context_kind is distinct from 'council_term')
    or (p_purpose='council_yla_attendance' and p_context_kind is distinct from 'council_yla_event')
    or (p_purpose='futsal_attendance' and p_context_kind is distinct from 'sports_event')
    or (p_purpose='futsal_match_attendance' and p_context_kind is distinct from 'azfutsal_match')
    or (p_purpose='futsal_event_attendance' and p_context_kind is distinct from 'azfutsal_event')
    or (p_purpose='prayer_attendance' and p_context_kind is distinct from 'prayer') then raise exception 'บริบทสแกนไม่ตรงกับวัตถุประสงค์'; end if;
  if jsonb_typeof(p_embedding)<>'array' or jsonb_array_length(p_embedding)<>128
    or exists(select 1 from jsonb_array_elements(p_embedding) e where jsonb_typeof(e)<>'number') then raise exception 'ข้อมูลใบหน้าไม่ถูกต้อง'; end if;
  if coalesce(cardinality(p_candidate_student_ids),0)<1
    or (p_purpose<>'prayer_attendance' and cardinality(p_candidate_student_ids)>500)
    or cardinality(p_candidate_student_ids)<>(select count(distinct x) from unnest(p_candidate_student_ids) x) then raise exception 'รายชื่อนักเรียนไม่ถูกต้อง'; end if;

  if p_purpose='prayer_attendance' then
    if not public.prayer_face_is_scanner() then raise exception 'บัญชีนี้ไม่มีสิทธิ์ใช้กล้องสแกนละหมาด' using errcode='42501'; end if;
  elsif p_purpose in ('class_attendance','grade_selection','room_leave') then
    begin v_context_id:=p_context_key::bigint; exception when others then raise exception 'ห้องเรียนไม่ถูกต้อง'; end;
    if not public._can_manage_student_room_leave(v_context_id::integer) then raise exception 'ไม่มีสิทธิ์สแกนรายชื่อนักเรียนในห้องนี้' using errcode='42501'; end if;
    select count(*) into v_count from unnest(p_candidate_student_ids) x
      join public.class_students cs on cs.student_id=x and cs.class_id=v_context_id and cs.is_active is not false;
    if v_count<>cardinality(p_candidate_student_ids) then raise exception 'รายชื่อนักเรียนอยู่นอกห้องที่ได้รับสิทธิ์' using errcode='42501'; end if;
  elsif p_purpose in ('sports_attendance','sports_transactions') then
    if exists(select 1 from unnest(p_candidate_student_ids) x where not public.prayer_face_can_enroll(x)) then raise exception 'สแกนได้เฉพาะนักเรียนในห้องที่ปรึกษาปัจจุบัน' using errcode='42501'; end if;
  elsif p_purpose='council_savings' then
    begin v_context_id:=p_context_key::bigint; exception when others then raise exception 'วาระสภาไม่ถูกต้อง'; end;
    if not public.can_manage_council_savings(v_context_id) then raise exception 'ไม่มีสิทธิ์ค้นหาสมาชิกเพื่อบันทึกเงินออม' using errcode='42501'; end if;
    select count(*) into v_count from unnest(p_candidate_student_ids) x join public.council_members cm on cm.student_id=x and cm.term_id=v_context_id and cm.status='active';
    if v_count<>cardinality(p_candidate_student_ids) then raise exception 'รายชื่ออยู่นอกวาระสภาที่เลือก' using errcode='42501'; end if;
  elsif p_purpose='council_attendance' then
    begin v_context_id:=p_context_key::bigint; exception when others then raise exception 'กิจกรรมหรือวาระสภาไม่ถูกต้อง'; end;
    select count(*) into v_count from unnest(p_candidate_student_ids) x
      join public.council_members cm on cm.student_id=x and cm.status='active'
      join public.council_positions cp on cp.id=cm.position_id
      where cm.term_id=v_context_id and public.can_manage_council_daily_duty(cm.term_id,cm.position_id);
    if v_count<>cardinality(p_candidate_student_ids) then raise exception 'ไม่มีสิทธิ์สแกนสมาชิกบางคนในกิจกรรม/เวรนี้' using errcode='42501'; end if;
  elsif p_purpose='council_yla_attendance' then
    begin v_context_id:=p_context_key::bigint; exception when others then raise exception 'กิจกรรม YLA ไม่ถูกต้อง'; end;
    if public.get_user_role() not in ('admin','teacher') then raise exception 'ไม่มีสิทธิ์เช็คชื่อกิจกรรม YLA' using errcode='42501'; end if;
    select count(*) into v_count from unnest(p_candidate_student_ids) x
      join public.council_yla_participants yp on yp.student_id=x and yp.event_id=v_context_id and yp.status='registered';
    if v_count<>cardinality(p_candidate_student_ids) then raise exception 'รายชื่อนักเรียนอยู่นอกกิจกรรม YLA นี้' using errcode='42501'; end if;
  elsif p_purpose='futsal_attendance' then
    begin v_context_uuid:=p_context_key::uuid; exception when others then raise exception 'กิจกรรมกีฬาไม่ถูกต้อง'; end;
    if not public.is_sports_competition_admin() then raise exception 'ไม่มีสิทธิ์สแกนกิจกรรมกีฬา' using errcode='42501'; end if;
    select count(*) into v_count from unnest(p_candidate_student_ids) x join public.registrations r on r.student_id=x and r.event_id=v_context_uuid;
    if v_count<>cardinality(p_candidate_student_ids) then raise exception 'รายชื่อนักกีฬาอยู่นอกกิจกรรมนี้' using errcode='42501'; end if;
  elsif p_purpose in ('futsal_match_attendance','futsal_event_attendance') then
    if not exists(select 1 from public.azfutsal_admins a where a.profile_id=v_uid and (a.scopes @> array['full']::text[] or a.scopes @> array['checkin']::text[])) then
      raise exception 'บัญชีนี้ไม่มีสิทธิ์สแกนเช็คอินฟุตซอล' using errcode='42501'; end if;
    if p_purpose='futsal_match_attendance' then
      if cardinality(string_to_array(p_context_key,'|'))<>2 then raise exception 'แมตช์ฟุตซอลไม่ถูกต้อง'; end if;
      select count(distinct x) into v_count from unnest(p_candidate_student_ids) x
        join public.azfutsal_players ap on ap.student_id=x
        join public.azfutsal_matches am on am.level=split_part(p_context_key,'|',1) and am.match_code=split_part(p_context_key,'|',2)
          and ap.team_id in (am.team_a_id,am.team_b_id);
    else
      select count(distinct x) into v_count from unnest(p_candidate_student_ids) x join public.azfutsal_players ap on ap.student_id=x;
    end if;
    if v_count<>cardinality(p_candidate_student_ids) then raise exception 'รายชื่อนักกีฬาอยู่นอกกิจกรรมฟุตซอลที่เลือก' using errcode='42501'; end if;
  end if;

  select t.student_id,s.student_code,s.full_name,s.main_room,s.image_url,
    (1-(t.embedding <=> ('['|| (select string_agg(value,',') from jsonb_array_elements_text(p_embedding)) ||']')::extensions.vector))::double precision similarity
  into v_best
  from public.prayer_face_templates t join public.students s on s.id=t.student_id
  join public.prayer_face_consents c on c.student_id=t.student_id and c.is_active and p_purpose=any(c.purpose_scopes)
  where s.is_active and t.model_version='opencv-yunet-sface-int8-2021dec-v1'
    and extensions.vector_dims(t.embedding)=128 and t.student_id=any(p_candidate_student_ids)
  order by t.embedding <=> ('['|| (select string_agg(value,',') from jsonb_array_elements_text(p_embedding)) ||']')::extensions.vector
  limit 1;
  if not found then return jsonb_build_object('matched',false,'reason','no_consented_candidate'); end if;

  select (1-(t.embedding <=> ('['|| (select string_agg(value,',') from jsonb_array_elements_text(p_embedding)) ||']')::extensions.vector))::double precision
  into v_second
  from public.prayer_face_templates t join public.prayer_face_consents c on c.student_id=t.student_id and c.is_active and p_purpose=any(c.purpose_scopes)
  where t.student_id=any(p_candidate_student_ids) and t.student_id<>v_best.student_id
    and t.model_version='opencv-yunet-sface-int8-2021dec-v1' and extensions.vector_dims(t.embedding)=128
  order by t.embedding <=> ('['|| (select string_agg(value,',') from jsonb_array_elements_text(p_embedding)) ||']')::extensions.vector limit 1;
  if v_best.similarity<0.363 then return jsonb_build_object('matched',false,'reason','low_similarity','similarity',v_best.similarity); end if;
  if v_second is not null and v_best.similarity-v_second<0.08 then return jsonb_build_object('matched',false,'reason','ambiguous','similarity',v_best.similarity); end if;
  return jsonb_build_object('matched',true,'student',jsonb_build_object('id',v_best.student_id,'student_code',v_best.student_code,
    'full_name',v_best.full_name,'main_room',v_best.main_room,'image_url',v_best.image_url),'similarity',v_best.similarity);
end;
$$;
revoke all on function public.prayer_face_match_scan_roster(jsonb,text,text,text,integer[]) from public,anon;
grant execute on function public.prayer_face_match_scan_roster(jsonb,text,text,text,integer[]) to authenticated;

-- Match several detected faces with one authenticated request. Each result uses
-- the same purpose, context and roster authorization as the single-face RPC.
create or replace function public.prayer_face_match_scan_roster_batch(
  p_embeddings jsonb,
  p_purpose text,
  p_context_kind text,
  p_context_key text,
  p_candidate_student_ids integer[]
)
returns jsonb language plpgsql security definer set search_path=pg_catalog,public as $$
declare v_item record; v_result jsonb; v_results jsonb:='[]'::jsonb;
begin
  if jsonb_typeof(p_embeddings)<>'array' or jsonb_array_length(p_embeddings)>12 then raise exception 'จำนวนใบหน้าในภาพไม่ถูกต้อง'; end if;
  for v_item in select value, ordinality from jsonb_array_elements(p_embeddings) with ordinality loop
    v_result:=public.prayer_face_match_scan_roster(v_item.value,p_purpose,p_context_kind,p_context_key,p_candidate_student_ids);
    v_results:=v_results||jsonb_build_array(jsonb_build_object(
      'face_index',v_item.ordinality-1,'matched',coalesce((v_result->>'matched')::boolean,false),
      'student',v_result->'student','similarity',v_result->'similarity','reason',v_result->>'reason'));
  end loop;
  return v_results;
end;
$$;
revoke all on function public.prayer_face_match_scan_roster_batch(jsonb,text,text,text,integer[]) from public,anon;
grant execute on function public.prayer_face_match_scan_roster_batch(jsonb,text,text,text,integer[]) to authenticated;

-- Every prayer matching path, including old batch clients, requires prayer-purpose consent.
create or replace function public.prayer_face_match_candidate(p_embedding extensions.vector,p_prayer_period text)
returns jsonb language plpgsql security definer set search_path=pg_catalog,public,extensions as $$
declare v_ids integer[];
begin
  if p_embedding is null then return jsonb_build_object('matched',false,'reason','invalid_embedding'); end if;
  if p_prayer_period not in ('dhuhr','asr') then raise exception 'ช่วงเวลาละหมาดไม่ถูกต้อง'; end if;
  select array_agg(s.id) into v_ids from public.students s join public.prayer_face_consents c on c.student_id=s.id and c.is_active and 'prayer_attendance'=any(c.purpose_scopes) where s.is_active;
  if coalesce(cardinality(v_ids),0)=0 then return jsonb_build_object('matched',false,'reason','no_consented_candidate'); end if;
  return public.prayer_face_match_scan_roster(p_embedding::text::jsonb,'prayer_attendance','prayer','',
    v_ids);
end;
$$;
revoke all on function public.prayer_face_match_candidate(extensions.vector,text) from public,anon;
grant execute on function public.prayer_face_match_candidate(extensions.vector,text) to authenticated;

create or replace function public.prayer_face_match_candidates(p_embeddings jsonb,p_prayer_period text)
returns jsonb language plpgsql security definer set search_path=pg_catalog,public,extensions as $$
declare v_item jsonb; v_results jsonb:='[]'::jsonb; v_index integer:=0; v_result jsonb; v_ids integer[];
begin
  if p_prayer_period not in ('dhuhr','asr') then raise exception 'ช่วงเวลาละหมาดไม่ถูกต้อง'; end if;
  if jsonb_typeof(p_embeddings)<>'array' or jsonb_array_length(p_embeddings)>12 then raise exception 'ข้อมูลใบหน้าไม่ถูกต้องหรือมีจำนวนเกินกำหนด'; end if;
  select array_agg(s.id order by s.id) into v_ids from public.students s join public.prayer_face_consents c on c.student_id=s.id and c.is_active and 'prayer_attendance'=any(c.purpose_scopes) where s.is_active;
  for v_item in select value from jsonb_array_elements(p_embeddings) loop
    v_result:=case when coalesce(cardinality(v_ids),0)=0 then jsonb_build_object('matched',false,'reason','no_consented_candidate')
      else public.prayer_face_match_scan_roster(v_item,'prayer_attendance','prayer','',v_ids) end;
    v_results:=v_results||jsonb_build_array(jsonb_build_object('face_index',v_index,'matched',coalesce((v_result->>'matched')::boolean,false),'student',v_result->'student','similarity',v_result->'similarity','reason',v_result->>'reason'));
    v_index:=v_index+1;
  end loop;
  return v_results;
end;
$$;
revoke all on function public.prayer_face_match_candidates(jsonb,text) from public,anon;
grant execute on function public.prayer_face_match_candidates(jsonb,text) to authenticated;
