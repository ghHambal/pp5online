alter table public.prayer_records
  drop constraint if exists prayer_records_input_method_check;

alter table public.prayer_records
  add constraint prayer_records_input_method_check
  check (input_method = any (array['qr'::text, 'manual'::text, 'face'::text]));
