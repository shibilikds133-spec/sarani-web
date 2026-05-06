-- Allow public (unauthenticated) users to read site settings.
-- All values in this table are non-sensitive display config (hero text, social links, etc.).
-- Wrapped in IF NOT EXISTS so this migration is safe to re-run.
DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE policyname = 'Public read settings'
      AND tablename  = 'settings'
  ) THEN
    CREATE POLICY "Public read settings"
      ON public.settings FOR SELECT
      USING (true);
  END IF;
END $$;
