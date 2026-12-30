-- ดึงและซิงก์คะแนนความสะอาดจาก ZeroWaste อัตโนมัติรายสัปดาห์
-- เก็บ secret สำหรับยืนยัน pg_cron ไว้ใน schema private (anon/authenticated อ่านไม่ได้)
CREATE SCHEMA IF NOT EXISTS private;

CREATE TABLE IF NOT EXISTS private.zerowaste_cron_config (
  id smallint PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  cron_secret text NOT NULL CHECK (char_length(btrim(cron_secret)) >= 16),
  updated_at timestamptz NOT NULL DEFAULT now()
);
REVOKE ALL ON TABLE private.zerowaste_cron_config FROM PUBLIC, anon, authenticated;

-- ค่าเริ่มต้น: เปิดซิงก์อัตโนมัติทุกวันอาทิตย์ เวลา 21:00 น. (เวลาไทย) ใช้รอบล่าสุดที่ยืนยันแล้วและเขียนทับค่าเดิม
INSERT INTO public.system_config(key, value)
VALUES (
  'zeroWasteAutoSync',
  '{"enabled":true,"day_of_week":0,"hour_th":21,"score_set":"latest","overwrite":true}'
)
ON CONFLICT (key) DO NOTHING;

CREATE OR REPLACE FUNCTION private.trigger_zerowaste_auto_sync()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_cfg_raw text;
  v_cfg jsonb;
  v_last_raw text;
  v_last jsonb;
  v_now_th timestamp;
  v_day integer;
  v_hour integer;
  v_last_th timestamp;
  v_secret text;
BEGIN
  SELECT value INTO v_cfg_raw FROM public.system_config WHERE key = 'zeroWasteAutoSync';
  IF v_cfg_raw IS NULL THEN RETURN; END IF;
  BEGIN
    v_cfg := v_cfg_raw::jsonb;
  EXCEPTION WHEN OTHERS THEN
    RETURN;
  END;
  IF (v_cfg ->> 'enabled')::boolean IS NOT TRUE THEN RETURN; END IF;

  v_now_th := now() AT TIME ZONE 'Asia/Bangkok';
  v_day := COALESCE((v_cfg ->> 'day_of_week')::integer, 0);
  v_hour := COALESCE((v_cfg ->> 'hour_th')::integer, 21);
  IF EXTRACT(DOW FROM v_now_th)::integer IS DISTINCT FROM v_day
     OR EXTRACT(HOUR FROM v_now_th)::integer IS DISTINCT FROM v_hour THEN
    RETURN;
  END IF;

  SELECT value INTO v_last_raw FROM public.system_config WHERE key = 'zeroWasteAutoSyncLastRun';
  IF v_last_raw IS NOT NULL THEN
    BEGIN
      v_last := v_last_raw::jsonb;
      IF (v_last ->> 'trigger') = 'cron' AND nullif(v_last ->> 'ran_at', '') IS NOT NULL THEN
        v_last_th := ((v_last ->> 'ran_at')::timestamptz) AT TIME ZONE 'Asia/Bangkok';
        IF v_last_th::date = v_now_th::date THEN RETURN; END IF;
      END IF;
    EXCEPTION WHEN OTHERS THEN
      NULL;
    END;
  END IF;

  SELECT cron_secret INTO v_secret FROM private.zerowaste_cron_config WHERE id = 1;
  IF v_secret IS NULL OR char_length(btrim(v_secret)) < 16 THEN RETURN; END IF;

  PERFORM net.http_post(
    url := 'https://isupghduywzqbmnjgtip.supabase.co/functions/v1/zerowaste-life-skill',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'x-cron-secret', v_secret
    ),
    body := jsonb_build_object('operation', 'cron_sync')
  );
END;
$$;

REVOKE ALL ON FUNCTION private.trigger_zerowaste_auto_sync() FROM PUBLIC, anon, authenticated;

DO $schedule$
DECLARE v_job_id bigint;
BEGIN
  FOR v_job_id IN SELECT jobid FROM cron.job WHERE jobname = 'zerowaste-weekly-auto-sync'
  LOOP
    PERFORM cron.unschedule(v_job_id);
  END LOOP;
  PERFORM cron.schedule(
    'zerowaste-weekly-auto-sync',
    '5 * * * *',
    $command$SELECT private.trigger_zerowaste_auto_sync();$command$
  );
END;
$schedule$;
