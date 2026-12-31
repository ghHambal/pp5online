-- Read-only self-service overview for an active/current council member's own
-- daily duty attendance (assembly, Dhuhr, Asr). Keeps the base table locked down
-- and returns strictly rows belonging to the signed-in student's own membership
-- in the requested term.
create or replace function public.get_my_council_daily_duty_overview(p_term_id bigint)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_membership_id bigint;
  v_records jsonb := '[]'::jsonb;
begin
  if v_uid is null or p_term_id is null then
    raise exception 'invalid request' using errcode = '22023';
  end if;

  select cm.id
    into v_membership_id
  from public.council_members cm
  join public.students s on s.id = cm.student_id
  where cm.term_id = p_term_id
    and s.profile_id = v_uid
  order by case when cm.status = 'active' then 0 else 1 end, cm.id
  limit 1;

  if v_membership_id is null then
    return jsonb_build_object('membership_id', null, 'records', '[]'::jsonb);
  end if;

  select coalesce(jsonb_agg(to_jsonb(r) order by r.duty_date desc, r.duty_type asc), '[]'::jsonb)
    into v_records
  from (
    select d.duty_date, d.duty_type, d.status, d.note, d.updated_at
    from public.council_daily_duty_attendance d
    where d.term_id = p_term_id
      and d.membership_id = v_membership_id
    order by d.duty_date desc, d.duty_type asc
    limit 500
  ) r;

  return jsonb_build_object(
    'membership_id', v_membership_id,
    'records', v_records
  );
end;
$$;

revoke all on function public.get_my_council_daily_duty_overview(bigint) from public, anon;
grant execute on function public.get_my_council_daily_duty_overview(bigint) to authenticated;
