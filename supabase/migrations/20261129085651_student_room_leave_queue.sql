-- Student requests for a classroom exit. Pending requests reserve an active
-- leave slot until they are approved, rejected, cancelled, or expire.

create table if not exists public.student_room_leave_requests (
  id uuid primary key default gen_random_uuid(),
  student_id integer not null references public.students(id) on delete cascade,
  class_id integer not null references public.classes(id) on delete cascade,
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'rejected', 'cancelled', 'expired')),
  permission_id uuid references public.student_leave_permissions(id) on delete set null,
  reviewed_by uuid references public.profiles(id) on delete set null,
  reviewed_at timestamptz,
  expires_at timestamptz not null default (now() + interval '45 minutes'),
  created_at timestamptz not null default now()
);

create index if not exists student_room_leave_requests_class_queue_idx
  on public.student_room_leave_requests (class_id, created_at)
  where status = 'pending';
create index if not exists student_room_leave_requests_student_idx
  on public.student_room_leave_requests (student_id, created_at desc);
create unique index if not exists student_room_leave_requests_one_pending_per_student_class_idx
  on public.student_room_leave_requests (student_id, class_id)
  where status = 'pending';

alter table public.student_room_leave_requests enable row level security;
revoke all on public.student_room_leave_requests from anon, authenticated;
grant select on public.student_room_leave_requests to authenticated;

create or replace function public._can_manage_student_room_leave(p_class_id integer)
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select auth.uid() is not null and (
    exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid())
        and (p.role = 'admin' or p.is_also_admin is true)
    )
    or exists (
      select 1
      from public.classes c
      join public.master_subjects ms on ms.id = c.course_id
      join public.teachers t on t.id = ms.teacher_id
      where c.id = p_class_id and t.profile_id = (select auth.uid())
    )
  );
$$;
revoke all on function public._can_manage_student_room_leave(integer) from public, anon;
grant execute on function public._can_manage_student_room_leave(integer) to authenticated;

drop policy if exists student_room_leave_requests_select_own_or_teacher on public.student_room_leave_requests;
create policy student_room_leave_requests_select_own_or_teacher
  on public.student_room_leave_requests for select to authenticated
  using (
    exists (
      select 1 from public.students s
      where s.id = student_id and s.profile_id = (select auth.uid())
    )
    or public._can_manage_student_room_leave(class_id)
  );

create or replace function public._student_room_leave_max_active(p_class_id integer)
returns integer
language plpgsql stable security definer
set search_path = ''
as $$
declare
  v_limit integer;
  v_raw text;
begin
  if auth.uid() is null then raise exception 'authentication required' using errcode = '42501'; end if;
  select max_active into v_limit
  from public.class_leave_settings where class_id = p_class_id;
  if v_limit is not null then return greatest(1, least(v_limit, 30)); end if;

  select value into v_raw from public.system_config where key = 'leaveMaxActiveByClass';
  if v_raw is not null then
    begin
      v_limit := (v_raw::jsonb ->> p_class_id::text)::integer;
    exception when others then v_limit := null;
    end;
  end if;
  if v_limit is null then
    select nullif(value, '')::integer into v_limit
    from public.system_config where key = 'leaveDefaultMaxActive';
  end if;
  return greatest(1, least(coalesce(v_limit, 3), 30));
end;
$$;
revoke all on function public._student_room_leave_max_active(integer) from public, anon;
grant execute on function public._student_room_leave_max_active(integer) to authenticated;

create or replace function public.get_student_room_leave_capacity(p_class_id integer)
returns jsonb
language plpgsql stable security definer
set search_path = ''
as $$
declare
  v_student_id integer;
  v_active integer;
  v_pending integer;
  v_limit integer;
begin
  if auth.uid() is null then raise exception 'authentication required' using errcode = '42501'; end if;
  select id into v_student_id from public.students
  where profile_id = (select auth.uid());
  if v_student_id is null or not exists (
    select 1 from public.class_students cs
    where cs.student_id = v_student_id and cs.class_id = p_class_id
  ) then
    raise exception 'not enrolled in this class' using errcode = '42501';
  end if;
  select count(*) into v_active from public.student_leave_permissions
  where class_id = p_class_id and status = 'active';
  select count(*) into v_pending from public.student_room_leave_requests
  where class_id = p_class_id and status = 'pending' and expires_at > now();
  v_limit := public._student_room_leave_max_active(p_class_id);
  return jsonb_build_object(
    'active', v_active, 'pending', v_pending, 'max_active', v_limit,
    'available', greatest(0, v_limit - v_active - v_pending),
    'can_request', (v_active + v_pending) < v_limit
  );
end;
$$;
revoke all on function public.get_student_room_leave_capacity(integer) from public, anon;
grant execute on function public.get_student_room_leave_capacity(integer) to authenticated;

create or replace function public.submit_student_room_leave_request(p_class_id integer)
returns public.student_room_leave_requests
language plpgsql security definer
set search_path = ''
as $$
declare
  v_student_id integer;
  v_active integer;
  v_pending integer;
  v_limit integer;
  v_request public.student_room_leave_requests%rowtype;
begin
  if auth.uid() is null then raise exception 'authentication required' using errcode = '42501'; end if;
  select id into v_student_id from public.students where profile_id = (select auth.uid());
  if v_student_id is null or not exists (
    select 1 from public.class_students cs where cs.student_id = v_student_id and cs.class_id = p_class_id
  ) then raise exception 'not enrolled in this class' using errcode = '42501'; end if;

  perform pg_catalog.pg_advisory_xact_lock(p_class_id);
  update public.student_room_leave_requests
    set status = 'expired'
    where class_id = p_class_id and status = 'pending' and expires_at <= now();

  if exists (
    select 1 from public.student_leave_permissions
    where student_id = v_student_id and class_id = p_class_id and status = 'active'
  ) then raise exception 'already outside the classroom' using errcode = '55000'; end if;
  if exists (
    select 1 from public.student_room_leave_requests
    where student_id = v_student_id and class_id = p_class_id and status = 'pending'
  ) then raise exception 'request already queued' using errcode = '23505'; end if;

  select count(*) into v_active from public.student_leave_permissions
  where class_id = p_class_id and status = 'active';
  select count(*) into v_pending from public.student_room_leave_requests
  where class_id = p_class_id and status = 'pending' and expires_at > now();
  v_limit := public._student_room_leave_max_active(p_class_id);
  if v_active + v_pending >= v_limit then
    raise exception 'classroom leave queue is full' using errcode = '55000';
  end if;

  insert into public.student_room_leave_requests(student_id, class_id)
  values (v_student_id, p_class_id) returning * into v_request;
  return v_request;
end;
$$;
revoke all on function public.submit_student_room_leave_request(integer) from public, anon;
grant execute on function public.submit_student_room_leave_request(integer) to authenticated;

create or replace function public.cancel_student_room_leave_request(p_request_id uuid)
returns public.student_room_leave_requests
language plpgsql security definer
set search_path = ''
as $$
declare
  v_request public.student_room_leave_requests%rowtype;
  v_student_id integer;
begin
  if auth.uid() is null then raise exception 'authentication required' using errcode = '42501'; end if;
  select id into v_student_id from public.students where profile_id = (select auth.uid());
  select * into v_request from public.student_room_leave_requests where id = p_request_id for update;
  if not found or v_student_id is null or v_request.student_id <> v_student_id then
    raise exception 'request not found' using errcode = '42501';
  end if;
  if v_request.status <> 'pending' then raise exception 'request is no longer pending' using errcode = '55000'; end if;
  update public.student_room_leave_requests set status = 'cancelled'
    where id = p_request_id returning * into v_request;
  return v_request;
end;
$$;
revoke all on function public.cancel_student_room_leave_request(uuid) from public, anon;
grant execute on function public.cancel_student_room_leave_request(uuid) to authenticated;

create or replace function public.create_student_room_leave_permission(
  p_student_id integer,
  p_class_id integer,
  p_teacher_id integer,
  p_reason text,
  p_duration_minutes integer
)
returns public.student_leave_permissions
language plpgsql security definer
set search_path = ''
as $$
declare
  v_permission public.student_leave_permissions%rowtype;
  v_active integer;
  v_pending integer;
  v_limit integer;
  v_weekly_limit integer;
  v_weekly_count integer;
  v_start timestamptz;
  v_end timestamptz;
begin
  if auth.uid() is null or not public._can_manage_student_room_leave(p_class_id) then
    raise exception 'not authorized to issue leave permission' using errcode = '42501';
  end if;
  if p_duration_minutes is null or p_duration_minutes < 1 or p_duration_minutes > 180
    or nullif(btrim(coalesce(p_reason, '')), '') is null then
    raise exception 'reason and duration are required' using errcode = '22023';
  end if;
  if not exists (select 1 from public.class_students cs where cs.class_id = p_class_id and cs.student_id = p_student_id) then
    raise exception 'student is not enrolled in this class' using errcode = '22023';
  end if;
  if p_teacher_id is null or not exists (
    select 1 from public.teachers t where t.id = p_teacher_id and (
      t.profile_id = (select auth.uid()) or exists (
        select 1 from public.profiles p where p.id = (select auth.uid())
          and (p.role = 'admin' or p.is_also_admin is true)
      )
    )
  ) then raise exception 'teacher account not found' using errcode = '42501'; end if;

  perform pg_catalog.pg_advisory_xact_lock(p_class_id);
  update public.student_room_leave_requests set status = 'expired'
    where class_id = p_class_id and status = 'pending' and expires_at <= now();
  if exists (select 1 from public.student_room_leave_requests r
    where r.student_id = p_student_id and r.class_id = p_class_id and r.status = 'pending' and r.expires_at > now()) then
    raise exception 'student already has a queued request; review that request first' using errcode = '55000';
  end if;
  select count(*) into v_active from public.student_leave_permissions where class_id = p_class_id and status = 'active';
  select count(*) into v_pending from public.student_room_leave_requests
    where class_id = p_class_id and status = 'pending' and expires_at > now();
  v_limit := public._student_room_leave_max_active(p_class_id);
  if v_active + v_pending >= v_limit then
    raise exception 'classroom leave capacity is full or reserved' using errcode = '55000';
  end if;

  select coalesce(max_per_student_week, 2) into v_weekly_limit
    from public.class_leave_settings where class_id = p_class_id;
  if not found then
    select coalesce(nullif(value, '')::integer, 2) into v_weekly_limit
      from public.system_config where key = 'leaveDefaultMaxPerStudentWeek';
  end if;
  v_weekly_limit := greatest(1, least(coalesce(v_weekly_limit, 2), 14));
  v_start := date_trunc('week', now() at time zone 'Asia/Bangkok') at time zone 'Asia/Bangkok';
  v_end := v_start + interval '7 days';
  select count(*) into v_weekly_count from public.student_leave_permissions
    where student_id = p_student_id and class_id = p_class_id and created_at >= v_start and created_at < v_end;
  if v_weekly_count >= v_weekly_limit then
    raise exception 'student weekly leave limit reached' using errcode = '55000';
  end if;

  insert into public.student_leave_permissions(student_id, class_id, teacher_id, reason, allowed_duration, status)
    values (p_student_id, p_class_id, p_teacher_id, btrim(p_reason), p_duration_minutes, 'active')
    returning * into v_permission;
  return v_permission;
end;
$$;
revoke all on function public.create_student_room_leave_permission(integer, integer, integer, text, integer) from public, anon;
grant execute on function public.create_student_room_leave_permission(integer, integer, integer, text, integer) to authenticated;

create or replace function public.review_student_room_leave_request(
  p_request_id uuid,
  p_status text,
  p_reason text default null,
  p_duration_minutes integer default null,
  p_teacher_id integer default null
)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare
  v_request public.student_room_leave_requests%rowtype;
  v_permission public.student_leave_permissions%rowtype;
  v_active integer;
  v_weekly_count integer;
  v_weekly_limit integer;
  v_limit integer;
  v_reason text;
  v_start timestamptz;
  v_end timestamptz;
begin
  if auth.uid() is null or p_status not in ('approved', 'rejected') then
    raise exception 'invalid review status' using errcode = '22023';
  end if;
  select * into v_request from public.student_room_leave_requests where id = p_request_id for update;
  if not found or not public._can_manage_student_room_leave(v_request.class_id) then
    raise exception 'not authorized to review request' using errcode = '42501';
  end if;
  perform pg_catalog.pg_advisory_xact_lock(v_request.class_id);
  if v_request.status <> 'pending' then raise exception 'request is no longer pending' using errcode = '55000'; end if;
  if p_status = 'approved' and exists (
    select 1 from public.student_room_leave_requests earlier
    where earlier.class_id = v_request.class_id
      and earlier.status = 'pending' and earlier.expires_at > now()
      and (earlier.created_at, earlier.id) < (v_request.created_at, v_request.id)
  ) then raise exception 'please review the earliest queued request first' using errcode = '55000'; end if;

  if p_status = 'rejected' then
    update public.student_room_leave_requests
      set status = 'rejected', reviewed_by = (select auth.uid()), reviewed_at = now()
      where id = p_request_id returning * into v_request;
    return jsonb_build_object('request', to_jsonb(v_request), 'permission', null);
  end if;

  if v_request.expires_at <= now() then
    update public.student_room_leave_requests set status = 'expired' where id = p_request_id;
    raise exception 'request expired' using errcode = '55000';
  end if;
  if exists (select 1 from public.student_leave_permissions p
    where p.student_id = v_request.student_id and p.class_id = v_request.class_id and p.status = 'active') then
    raise exception 'student already has an active leave permission' using errcode = '55000';
  end if;
  if p_duration_minutes is null or p_duration_minutes < 1 or p_duration_minutes > 180 then
    raise exception 'duration must be between 1 and 180 minutes' using errcode = '22023';
  end if;
  v_reason := nullif(btrim(coalesce(p_reason, '')), '');
  if v_reason is null then raise exception 'reason is required' using errcode = '22023'; end if;

  select count(*) into v_active from public.student_leave_permissions
  where class_id = v_request.class_id and status = 'active';
  v_limit := public._student_room_leave_max_active(v_request.class_id);
  if v_active >= v_limit then raise exception 'classroom leave capacity is full' using errcode = '55000'; end if;

  select coalesce(max_per_student_week, 2) into v_weekly_limit
  from public.class_leave_settings where class_id = v_request.class_id;
  if not found then
    select coalesce(nullif(value, '')::integer, 2) into v_weekly_limit
    from public.system_config where key = 'leaveDefaultMaxPerStudentWeek';
  end if;
  v_weekly_limit := greatest(1, least(coalesce(v_weekly_limit, 2), 14));
  v_start := date_trunc('week', now() at time zone 'Asia/Bangkok') at time zone 'Asia/Bangkok';
  v_end := v_start + interval '7 days';
  select count(*) into v_weekly_count from public.student_leave_permissions
  where student_id = v_request.student_id and class_id = v_request.class_id
    and created_at >= v_start and created_at < v_end;
  if v_weekly_count >= v_weekly_limit then
    raise exception 'student weekly leave limit reached' using errcode = '55000';
  end if;

  if p_teacher_id is null or not exists (
    select 1 from public.teachers t where t.id = p_teacher_id and (
      t.profile_id = (select auth.uid()) or exists (
        select 1 from public.profiles p where p.id = (select auth.uid())
          and (p.role = 'admin' or p.is_also_admin is true)
      )
    )
  ) then raise exception 'teacher account not found' using errcode = '42501'; end if;

  insert into public.student_leave_permissions(student_id, class_id, teacher_id, reason, allowed_duration, status)
  values (v_request.student_id, v_request.class_id, p_teacher_id, v_reason, p_duration_minutes, 'active')
  returning * into v_permission;
  if not found then raise exception 'teacher account not found' using errcode = '42501'; end if;

  update public.student_room_leave_requests
    set status = 'approved', permission_id = v_permission.id,
        reviewed_by = (select auth.uid()), reviewed_at = now()
    where id = p_request_id returning * into v_request;
  return jsonb_build_object('request', to_jsonb(v_request), 'permission', to_jsonb(v_permission));
end;
$$;
revoke all on function public.review_student_room_leave_request(uuid, text, text, integer, integer) from public, anon;
grant execute on function public.review_student_room_leave_request(uuid, text, text, integer, integer) to authenticated;

do $$
begin
  if not exists (
    select 1 from pg_publication_rel pr
    join pg_publication p on p.oid = pr.prpubid
    join pg_class c on c.oid = pr.prrelid
    where p.pubname = 'supabase_realtime' and c.relname = 'student_room_leave_requests'
  ) then
    alter publication supabase_realtime add table public.student_room_leave_requests;
  end if;
end $$;
