-- Store secretary and treasurer directly as gender-specific council member
-- positions. The four slots are M/W x secretary/treasurer.

update public.council_positions
set is_active = true,
    is_elected = false,
    seats_count = 1
where gender in ('M', 'W')
  and position_name in ('เลขานุการ', 'เหรัญญิก');

-- Move current shared assignments into their matching gender-specific member
-- positions before retiring the old assignments as a source of truth.
do $migration$
declare
  v_assignment record;
  v_position_id bigint;
begin
  for v_assignment in
    select a.term_id, a.role_key, a.student_id, t.academic_year,
           case
             when s.gender in ('M', 'ชาย', 'male') then 'M'
             when s.gender in ('W', 'หญิง', 'female') then 'W'
           end as gender,
           coalesce(cm.term_start_date, t.duty_start_date, current_date) as term_start_date
    from public.council_officer_assignments a
    join public.council_terms t on t.id = a.term_id
    join public.students s on s.id = a.student_id
    join lateral (
      select m.term_start_date
      from public.council_members m
      where m.term_id = a.term_id and m.student_id = a.student_id and m.status = 'active'
      order by m.created_at
      limit 1
    ) cm on true
    where a.student_id is not null
  loop
    if v_assignment.gender is null then continue; end if;

    select p.id into v_position_id
    from public.council_positions p
    where p.gender = v_assignment.gender
      and p.position_name = case v_assignment.role_key
        when 'secretary' then 'เลขานุการ'
        when 'treasurer' then 'เหรัญญิก'
      end
    limit 1;

    if v_position_id is null then continue; end if;

    update public.council_members m
    set status = 'ended',
        term_end_date = coalesce(m.term_end_date, greatest(current_date, coalesce(m.term_start_date, current_date))),
        updated_at = now()
    where m.term_id = v_assignment.term_id
      and m.position_id = v_position_id
      and m.status in ('designate', 'active')
      and m.student_id <> v_assignment.student_id;

    update public.council_members m
    set status = 'ended',
        term_end_date = coalesce(m.term_end_date, greatest(current_date, coalesce(m.term_start_date, current_date))),
        updated_at = now()
    where m.academic_year = v_assignment.academic_year
      and m.student_id = v_assignment.student_id
      and m.position_id = v_position_id
      and m.term_id is distinct from v_assignment.term_id
      and m.status = 'active';

    if not exists (
      select 1 from public.council_members m
      where m.term_id = v_assignment.term_id
        and m.student_id = v_assignment.student_id
        and m.position_id = v_position_id
        and m.status in ('designate', 'active')
    ) then
      insert into public.council_members (
        position_id, student_id, academic_year, source, status, term_id,
        term_start_date, appointment_method, position_role
      ) values (
        v_position_id, v_assignment.student_id, v_assignment.academic_year,
        'appointed', 'active', v_assignment.term_id,
        v_assignment.term_start_date, 'direct', 'member'
      );
    end if;

    update public.council_officer_assignments
    set student_id = null, updated_at = now()
    where term_id = v_assignment.term_id
      and role_key = v_assignment.role_key
      and student_id = v_assignment.student_id;
  end loop;
end;
$migration$;

drop function if exists public.assign_council_officer(bigint, text, integer);

create or replace function public.assign_council_officer(
  p_term_id bigint,
  p_role_key text,
  p_gender text,
  p_student_id integer default null
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_term public.council_terms%rowtype;
  v_position_id bigint;
  v_target_name text;
  v_student_gender text;
  v_previous public.council_members%rowtype;
  v_member public.council_members%rowtype;
  v_before jsonb;
begin
  if auth.uid() is null or not public.is_council_staff() then
    raise exception 'not authorized to assign council officers';
  end if;
  if p_role_key is null or p_gender is null
     or p_role_key not in ('secretary', 'treasurer') or p_gender not in ('M', 'W') then
    raise exception 'invalid council officer slot';
  end if;

  select * into v_term
  from public.council_terms t
  where t.id = p_term_id and t.status in ('active', 'upcoming')
  for update;
  if not found then raise exception 'council term is not editable'; end if;

  v_target_name := case p_role_key
    when 'secretary' then 'เลขานุการ'
    when 'treasurer' then 'เหรัญญิก'
  end;
  select p.id into v_position_id
  from public.council_positions p
  where p.gender = p_gender and p.position_name = v_target_name and p.is_active = true
  limit 1;
  if v_position_id is null then raise exception 'council officer position not found'; end if;

  if p_student_id is not null then
    select case
      when s.gender in ('M', 'ชาย', 'male') then 'M'
      when s.gender in ('W', 'หญิง', 'female') then 'W'
    end into v_student_gender
    from public.students s where s.id = p_student_id;
    if v_student_gender is null or v_student_gender <> p_gender then
      raise exception 'student gender does not match council officer position';
    end if;
    if not exists (
      select 1
      from public.council_members m
      join public.council_positions p on p.id = m.position_id
      where m.term_id = p_term_id and m.student_id = p_student_id
        and m.status = 'active' and p.gender = p_gender
        and (p.position_name not in ('เลขานุการ', 'เหรัญญิก') or m.position_id = v_position_id)
    ) then
      raise exception 'selected student must be an active council member in the same gender roster';
    end if;
    if exists (
      select 1
      from public.council_members m
      join public.council_positions p on p.id = m.position_id
      where m.term_id = p_term_id and m.student_id = p_student_id
        and m.status in ('designate', 'active')
        and p.position_name in ('เลขานุการ', 'เหรัญญิก')
        and m.position_id <> v_position_id
    ) then
      raise exception 'each secretary and treasurer position must have a different member';
    end if;
  end if;

  for v_previous in
    select m.* from public.council_members m
    where m.term_id = p_term_id and m.position_id = v_position_id
      and m.status in ('designate', 'active')
      and (p_student_id is null or m.student_id <> p_student_id)
    for update
  loop
    v_before := to_jsonb(v_previous);
    update public.council_members
    set status = 'ended',
        term_end_date = greatest(current_date, coalesce(v_previous.term_start_date, current_date)),
        updated_at = now()
    where id = v_previous.id
    returning * into v_previous;
    insert into public.council_member_audit_logs (
      term_id, member_id, action, actor_profile_id, before_data, after_data
    ) values (
      p_term_id, v_previous.id, 'council_officer_replaced', auth.uid(),
      v_before, to_jsonb(v_previous)
    );
  end loop;

  if p_student_id is null then return; end if;

  select m.* into v_member
  from public.council_members m
  where m.term_id = p_term_id and m.student_id = p_student_id
    and m.position_id = v_position_id and m.status in ('designate', 'active')
  for update;

  if found then
    v_before := to_jsonb(v_member);
    update public.council_members
    set status = 'active', term_end_date = null, source = 'appointed',
        appointment_method = 'direct', position_role = 'member', updated_at = now()
    where id = v_member.id
    returning * into v_member;
  else
    update public.council_members
    set status = 'ended',
        term_end_date = greatest(current_date, coalesce(term_start_date, current_date)),
        updated_at = now()
    where academic_year = v_term.academic_year
      and student_id = p_student_id
      and position_id = v_position_id
      and term_id is distinct from p_term_id
      and status = 'active';

    insert into public.council_members (
      position_id, student_id, academic_year, source, status, term_id,
      term_start_date, appointment_method, position_role
    ) values (
      v_position_id, p_student_id, v_term.academic_year, 'appointed', 'active', p_term_id,
      coalesce(v_term.duty_start_date, current_date), 'direct', 'member'
    ) returning * into v_member;
    v_before := null;
  end if;

  insert into public.council_member_audit_logs (
    term_id, member_id, action, actor_profile_id, before_data, after_data
  ) values (
    p_term_id, v_member.id, 'council_officer_assigned', auth.uid(),
    v_before, to_jsonb(v_member)
  );
end;
$$;
revoke all on function public.assign_council_officer(bigint, text, text, integer) from public, anon;
grant execute on function public.assign_council_officer(bigint, text, text, integer) to authenticated;

create or replace function public.can_manage_council_savings(p_term_id bigint)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select auth.uid() is not null and (
    public.is_council_staff()
    or exists (
      select 1
      from public.students s
      join public.council_members cm on cm.student_id = s.id
      join public.council_positions cp on cp.id = cm.position_id
      where s.profile_id = auth.uid()
        and cm.term_id = p_term_id
        and cm.status = 'active'
        and cp.position_name = 'เหรัญญิก'
    )
  );
$$;
revoke all on function public.can_manage_council_savings(bigint) from public, anon;
grant execute on function public.can_manage_council_savings(bigint) to authenticated;
