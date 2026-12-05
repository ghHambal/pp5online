create table if not exists public.student_profile_preferences (
  profile_id uuid primary key references public.profiles(id) on delete cascade,
  profile_image_path text,
  theme_color text not null default 'mint'
    check (theme_color in ('mint', 'rose', 'ocean', 'violet', 'amber', 'slate')),
  updated_at timestamptz not null default now(),
  constraint student_profile_image_path_owner check (
    profile_image_path is null or profile_image_path like profile_id::text || '/%'
  )
);

alter table public.student_profile_preferences enable row level security;
revoke all on public.student_profile_preferences from anon, authenticated;
grant select, insert, update on public.student_profile_preferences to authenticated;

drop policy if exists student_profile_preferences_select_own on public.student_profile_preferences;
create policy student_profile_preferences_select_own
  on public.student_profile_preferences for select to authenticated
  using (profile_id = (select auth.uid()));

drop policy if exists student_profile_preferences_insert_own on public.student_profile_preferences;
create policy student_profile_preferences_insert_own
  on public.student_profile_preferences for insert to authenticated
  with check (profile_id = (select auth.uid()));

drop policy if exists student_profile_preferences_update_own on public.student_profile_preferences;
create policy student_profile_preferences_update_own
  on public.student_profile_preferences for update to authenticated
  using (profile_id = (select auth.uid()))
  with check (profile_id = (select auth.uid()));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('student-profile-avatars', 'student-profile-avatars', false, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set
  public = false,
  file_size_limit = 5242880,
  allowed_mime_types = array['image/jpeg','image/png','image/webp'];

drop policy if exists student_profile_avatar_read_own on storage.objects;
create policy student_profile_avatar_read_own on storage.objects
  for select to authenticated
  using (
    bucket_id = 'student-profile-avatars'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

drop policy if exists student_profile_avatar_insert_own on storage.objects;
create policy student_profile_avatar_insert_own on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'student-profile-avatars'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

drop policy if exists student_profile_avatar_update_own on storage.objects;
create policy student_profile_avatar_update_own on storage.objects
  for update to authenticated
  using (
    bucket_id = 'student-profile-avatars'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  )
  with check (
    bucket_id = 'student-profile-avatars'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

drop policy if exists student_profile_avatar_delete_own on storage.objects;
create policy student_profile_avatar_delete_own on storage.objects
  for delete to authenticated
  using (
    bucket_id = 'student-profile-avatars'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );
