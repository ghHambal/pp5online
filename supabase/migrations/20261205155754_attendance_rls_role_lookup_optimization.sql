-- Evaluate the stable role lookup as an init plan once per attendance query,
-- instead of invoking it for each row scanned by the scoped dashboard RPC.
drop policy if exists attendances_admin_all on public.attendances;
create policy attendances_admin_all
  on public.attendances
  for all
  using ((select public.get_user_role()) = 'admin')
  with check ((select public.get_user_role()) = 'admin');

drop policy if exists attendances_teacher_own on public.attendances;
create policy attendances_teacher_own
  on public.attendances
  for all
  using (
    exists (
      select 1
      from public.classes c
      join public.master_subjects ms on ms.id = c.course_id
      join public.teachers t on t.id = ms.teacher_id
      where c.id = attendances.class_id and t.profile_id = (select auth.uid())
    )
    or exists (
      select 1
      from public.classes c
      join public.subject_co_teachers sct on sct.subject_id = c.course_id
      join public.teachers t on t.id = sct.teacher_id
      where c.id = attendances.class_id and t.profile_id = (select auth.uid())
    )
    or (select public.get_user_role()) = 'admin'
  )
  with check (
    exists (
      select 1
      from public.classes c
      join public.master_subjects ms on ms.id = c.course_id
      join public.teachers t on t.id = ms.teacher_id
      where c.id = attendances.class_id and t.profile_id = (select auth.uid())
    )
    or exists (
      select 1
      from public.classes c
      join public.subject_co_teachers sct on sct.subject_id = c.course_id
      join public.teachers t on t.id = sct.teacher_id
      where c.id = attendances.class_id and t.profile_id = (select auth.uid())
    )
    or (select public.get_user_role()) = 'admin'
  );
