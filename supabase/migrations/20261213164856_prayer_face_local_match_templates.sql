-- Only an authenticated prayer scanner may preload minimal active face templates.
-- The RPC is paginated and returns vectors, never enrollment photographs or camera frames.
create or replace function public.prayer_face_get_match_templates(
  p_offset integer default 0,
  p_limit integer default 500
)
returns table (
  student_id integer,
  student_code text,
  full_name text,
  main_room text,
  image_url text,
  embedding jsonb
)
language plpgsql
stable
security definer
set search_path = pg_catalog, public, extensions
as $$
begin
  if auth.uid() is null then
    raise exception 'authentication required' using errcode = '42501';
  end if;
  if not public.prayer_face_is_scanner() then
    raise exception 'บัญชีนี้ไม่มีสิทธิ์ใช้กล้องสแกนละหมาด' using errcode = '42501';
  end if;
  if p_offset is null or p_offset < 0 or p_limit is null or p_limit < 1 or p_limit > 500 then
    raise exception 'ช่วงข้อมูลแม่แบบใบหน้าไม่ถูกต้อง';
  end if;

  return query
    select s.id, s.student_code, s.full_name, s.main_room, s.image_url,
      t.embedding::text::jsonb
    from public.prayer_face_templates t
    join public.students s on s.id = t.student_id
    where s.is_active
      and t.model_version = 'opencv-yunet-sface-int8-2021dec-v1'
      and extensions.vector_dims(t.embedding) = 128
    order by t.student_id
    offset p_offset
    limit p_limit;
end;
$$;

revoke all on function public.prayer_face_get_match_templates(integer, integer) from public, anon;
grant execute on function public.prayer_face_get_match_templates(integer, integer) to authenticated;
