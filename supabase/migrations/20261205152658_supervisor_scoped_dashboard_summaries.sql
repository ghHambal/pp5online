-- Aggregate only classes visible in the selected supervisor scope. The legacy
-- global RPCs scan every attendance and score row, which times out on large schools.
create or replace function public.get_latest_class_attendances_for_classes(p_class_ids integer[])
returns table(class_id integer, last_check_date date)
language sql
stable
security invoker
set search_path = public
as $function$
  select a.class_id::integer, max(a.check_date)::date
  from public.attendances a
  where a.class_id = any(coalesce(p_class_ids, '{}'::integer[]))
  group by a.class_id;
$function$;

revoke all on function public.get_latest_class_attendances_for_classes(integer[]) from public, anon;
grant execute on function public.get_latest_class_attendances_for_classes(integer[]) to authenticated;

create or replace function public.get_filled_assignment_ids_for_classes(p_class_ids integer[])
returns table(assignment_id integer)
language sql
stable
security invoker
set search_path = public
as $function$
  select distinct ss.assignment_id::integer
  from public.student_scores ss
  join public.class_score_columns csc on csc.id = ss.assignment_id
  where csc.class_id = any(coalesce(p_class_ids, '{}'::integer[]))
    and ss.assignment_id is not null;
$function$;

revoke all on function public.get_filled_assignment_ids_for_classes(integer[]) from public, anon;
grant execute on function public.get_filled_assignment_ids_for_classes(integer[]) to authenticated;
