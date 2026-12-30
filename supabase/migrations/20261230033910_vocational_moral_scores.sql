INSERT INTO public.system_config (key, value)
SELECT 'vocationalMoralStartTerm', academic_year::text || '-' || semester::text
FROM public.academic_terms
WHERE is_current
ORDER BY academic_year DESC, semester DESC
LIMIT 1
ON CONFLICT (key) DO NOTHING;

INSERT INTO public.system_config (key, value)
SELECT 'vocationalMoralStartTerm', yr.value || '-' || sem.value
FROM public.system_config yr
CROSS JOIN public.system_config sem
WHERE yr.key = 'academicYear' AND yr.value ~ '^[0-9]{4}$'
  AND sem.key = 'semester' AND sem.value ~ '^[1-3]$'
ON CONFLICT (key) DO NOTHING;

CREATE SCHEMA IF NOT EXISTS private;
GRANT USAGE ON SCHEMA private TO authenticated;

CREATE FUNCTION private.vocational_moral_scores(p_class_id integer)
RETURNS TABLE (student_id integer, cleanliness numeric, prayer numeric)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_profile_id uuid := auth.uid();
  v_class record;
  v_start date;
  v_end date;
  v_current boolean;
BEGIN
  SELECT cls.course_id, ms.teacher_id, ms.subject_group,
         coalesce(cls.academic_year, (SELECT nullif(value, '')::integer FROM public.system_config WHERE key = 'academicYear')) AS academic_year,
         coalesce(cls.semester, (SELECT nullif(value, '')::integer FROM public.system_config WHERE key = 'semester')) AS semester
  INTO v_class
  FROM public.classes cls
  JOIN public.master_subjects ms ON ms.id = cls.course_id
  WHERE cls.id = p_class_id AND ms.subject_group IN ('ACDMVOC', 'AGMVOC');

  IF v_profile_id IS NULL OR NOT FOUND OR NOT (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = v_profile_id AND (role = 'admin' OR is_also_admin IS TRUE))
    OR EXISTS (
      SELECT 1 FROM public.teachers t
      WHERE t.profile_id = v_profile_id AND (
        t.id = v_class.teacher_id OR EXISTS (
          SELECT 1 FROM public.subject_co_teachers co
          WHERE co.teacher_id = t.id AND co.subject_id = v_class.course_id
        )
      )
    )
  ) THEN
    RAISE EXCEPTION 'บัญชีนี้ไม่มีสิทธิ์ดูคะแนนคุณธรรมของห้องเรียนนี้' USING ERRCODE = '42501';
  END IF;

  SELECT at.start_date, at.end_date, at.is_current
  INTO v_start, v_end, v_current
  FROM public.academic_terms at
  WHERE at.academic_year = v_class.academic_year AND at.semester = v_class.semester;

  -- The prayer gradebook uses the configured dates for the active term.
  IF v_current OR EXISTS (
    SELECT 1 FROM public.system_config yr CROSS JOIN public.system_config sem
    WHERE yr.key = 'academicYear' AND yr.value = v_class.academic_year::text
      AND sem.key = 'semester' AND sem.value = v_class.semester::text
  ) THEN
    v_start := coalesce((SELECT nullif(value, '')::date FROM public.system_config WHERE key = 'semester_start'), v_start);
    v_end := coalesce((SELECT nullif(value, '')::date FROM public.system_config WHERE key = 'semester_end'), v_end);
  END IF;

  RETURN QUERY
  SELECT cs.student_id,
         CASE WHEN ls.score IS NOT NULL THEN round(least(1, greatest(0, ls.score / lc.max_score)) * 15, 2) END,
         CASE WHEN v_end >= v_start AND EXISTS (
           SELECT 1 FROM public.prayer_records pr
           WHERE pr.student_id = cs.student_id AND pr.check_date BETWEEN v_start AND v_end
         ) THEN public._prayer_score_calc(cs.student_id, v_start, v_end) / 2 END
  FROM public.class_students cs
  LEFT JOIN public.life_skill_columns lc
    ON lc.academic_year = v_class.academic_year AND lc.semester = v_class.semester
   AND lc.category = 'สามัญ' AND lc.name = 'ความสะอาด' AND lc.max_score > 0
  LEFT JOIN public.life_skill_scores ls ON ls.column_id = lc.id AND ls.student_id = cs.student_id
  WHERE cs.class_id = p_class_id AND cs.is_active IS NOT FALSE;
END;
$$;

CREATE FUNCTION public.get_vocational_moral_scores(p_class_id integer)
RETURNS TABLE (student_id integer, cleanliness numeric, prayer numeric)
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = ''
AS $$
  SELECT * FROM private.vocational_moral_scores(p_class_id);
$$;

REVOKE ALL ON FUNCTION private.vocational_moral_scores(integer) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.get_vocational_moral_scores(integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION private.vocational_moral_scores(integer) TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_vocational_moral_scores(integer) TO authenticated;

-- Keep the teacher regrade preview and submission on the same vocational grading scale.
create or replace function public.preview_class_grades_to_regrade(p_class_id integer)
returns jsonb
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  v_teacher_id integer;
  v_subject_code text;
  v_subject_name text;
  v_subject_group text;
  v_grade_level text;
  v_class_name text;
  v_class_academic_year integer;
  v_class_semester integer;
  v_category text;
  v_result jsonb;
  v_weights_moral boolean := false;
  v_round_total boolean := true;
  v_start_term text;
begin
  select ms.teacher_id, ms.subject_code, ms.subject_name, ms.subject_group, ms.grade_level,
         c.class_name, c.academic_year, c.semester
  into v_teacher_id, v_subject_code, v_subject_name, v_subject_group, v_grade_level,
       v_class_name, v_class_academic_year, v_class_semester
  from public.classes c
  join public.master_subjects ms on ms.id = c.course_id
  where c.id = p_class_id;

  if v_teacher_id is null then
    raise exception 'ไม่พบวิชานี้';
  end if;
  if not exists (
    select 1 from public.teachers t
    where t.id = v_teacher_id and t.profile_id = auth.uid()
  ) then
    raise exception 'not authorized';
  end if;

  v_class_academic_year := coalesce(v_class_academic_year, (
    select nullif(value, '')::integer from public.system_config where key = 'academicYear'
  ));
  v_class_semester := coalesce(v_class_semester, (
    select nullif(value, '')::integer from public.system_config where key = 'semester'
  ));

  v_category := case when v_subject_group like 'AGM%' then 'ศาสนา' else 'สามัญ' end;

  IF v_subject_group = 'ACDMVOC' THEN
    SELECT value INTO v_start_term FROM public.system_config WHERE key = 'vocationalMoralStartTerm';
    v_weights_moral := coalesce(v_start_term ~ '^[0-9]{4}-[1-3]$'
      AND (v_class_academic_year::text || '-' || v_class_semester::text) >= v_start_term, false);
  END IF;
  IF v_weights_moral THEN
    v_round_total := coalesce((
      SELECT rounding->'total' <> 'false'::jsonb
      FROM public.class_score_display_settings WHERE class_id = p_class_id
    ), true);
  END IF;

  with score_limits as (
    select csc.class_id,
           sum(coalesce(csc.max_score, 0)) as max_total,
           count(*) as score_column_count
    from public.class_score_columns csc
    where csc.class_id = p_class_id
      and coalesce(csc.column_type, 'regular') not in ('bonus', 'override')
      and coalesce(csc.assignment_type, '') <> 'คะแนนพิเศษ'
    group by csc.class_id
  ),
  score_totals as (
    select csc.class_id,
           ss.student_id,
           sum(coalesce(ss.final_score, ss.original_score, 0)) as raw_total,
           count(*) filter (where coalesce(ss.final_score, ss.original_score) is not null) as scored_count
    from public.class_score_columns csc
    join public.student_scores ss on ss.assignment_id = csc.id
    where csc.class_id = p_class_id
      and coalesce(csc.column_type, 'regular') not in ('bonus', 'override')
      and coalesce(csc.assignment_type, '') <> 'คะแนนพิเศษ'
    group by csc.class_id, ss.student_id
  ),
  moral as materialized (
    select * from private.vocational_moral_scores(p_class_id) where v_weights_moral
  ),
  failing as (
    select en.student_id,
           s.full_name,
           s.student_code,
           case
             when nullif(trim(en.special_result), '') is not null then trim(en.special_result)
             when coalesce(sl.max_total, 0) = 0 then '0'
             else '0'
           end as grade_failed_at,
           nullif(trim(en.special_result), '') as special_result,
           result.total as raw_total,
           case when v_weights_moral then 100 else coalesce(sl.max_total, 0) end::numeric as max_total
    from public.class_students en
    join public.students s on s.id = en.student_id
    left join score_limits sl on true
    left join score_totals st on st.class_id = p_class_id and st.student_id = en.student_id
    left join moral on moral.student_id = en.student_id
    cross join lateral (
      select case when sl.max_total > 0 then
        least(1, greatest(0, coalesce(st.raw_total, 0)::numeric / sl.max_total)) * 80
          + moral.cleanliness + moral.prayer
      end as weighted_total
    ) weighted
    cross join lateral (
      select case
        when not v_weights_moral then round(coalesce(st.raw_total, 0))
        when v_round_total then round(weighted.weighted_total)
        else weighted.weighted_total
      end as total
    ) result
    where en.class_id = p_class_id
      and en.is_active is not false
      and (
        (
          nullif(trim(en.special_result), '') is not null
          and (not v_weights_moral or trim(en.special_result) !~ '^(0[.]5|[1-4]([.]5)?)$')
        )
        or (
          (not v_weights_moral or nullif(trim(en.special_result), '') is null)
          and coalesce(sl.score_column_count, 0) > 0
          and coalesce(st.scored_count, 0) >= sl.score_column_count
          and case
            when v_weights_moral then result.total < 50
            else coalesce(sl.max_total, 0) = 0 or (result.total / nullif(sl.max_total, 0) * 100) < 50
          end
        )
      )
  )
  select jsonb_build_object(
    'ok', true,
    'class_id', p_class_id,
    'class_name', v_class_name,
    'subject_code', v_subject_code,
    'subject_name', v_subject_name,
    'category', v_category,
    'academic_year', v_class_academic_year,
    'semester', v_class_semester,
    'already_submitted', exists (
      select 1 from public.regrade_class_submissions rcs where rcs.class_id = p_class_id
    ),
    'students', coalesce((
      select jsonb_agg(jsonb_build_object(
        'student_id', f.student_id,
        'full_name', f.full_name,
        'student_code', f.student_code,
        'grade_failed_at', f.grade_failed_at,
        'special_result', f.special_result,
        'raw_total', f.raw_total,
        'max_total', f.max_total
      ) order by f.full_name)
      from failing f
    ), '[]'::jsonb)
  ) into v_result;

  return v_result;
end;
$function$;
