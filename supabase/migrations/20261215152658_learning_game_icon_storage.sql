INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'student-learning-game-icons',
  'student-learning-game-icons',
  true,
  524288,
  ARRAY['image/png']::text[]
)
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS student_learning_game_icons_public_read ON storage.objects;
CREATE POLICY student_learning_game_icons_public_read
  ON storage.objects FOR SELECT TO public
  USING (bucket_id = 'student-learning-game-icons');

DROP POLICY IF EXISTS student_learning_game_icons_teacher_insert ON storage.objects;
CREATE POLICY student_learning_game_icons_teacher_insert
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'student-learning-game-icons'
    AND public.get_user_role() IN ('admin', 'teacher')
  );

DROP POLICY IF EXISTS student_learning_game_icons_teacher_update ON storage.objects;
CREATE POLICY student_learning_game_icons_teacher_update
  ON storage.objects FOR UPDATE TO authenticated
  USING (
    bucket_id = 'student-learning-game-icons'
    AND public.get_user_role() IN ('admin', 'teacher')
  )
  WITH CHECK (
    bucket_id = 'student-learning-game-icons'
    AND public.get_user_role() IN ('admin', 'teacher')
  );

DROP POLICY IF EXISTS student_learning_game_icons_teacher_delete ON storage.objects;
CREATE POLICY student_learning_game_icons_teacher_delete
  ON storage.objects FOR DELETE TO authenticated
  USING (
    bucket_id = 'student-learning-game-icons'
    AND public.get_user_role() IN ('admin', 'teacher')
  );
