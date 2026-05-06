-- Fix: change the status column default from 'approved' to 'pending'.
--
-- The previous migration (20260506_fix_auth_roles_and_status.sql) added the
-- status column with DEFAULT 'approved', which is incorrect. New profiles not
-- covered by the handle_new_user trigger would silently receive 'approved'
-- status instead of requiring explicit admin approval.
--
-- The handle_new_user trigger already sets status = 'pending' on every insert,
-- so this only affects edge-case rows created outside the trigger.
--
-- Existing rows are NOT changed; this only affects future inserts.

ALTER TABLE public.profiles ALTER COLUMN status SET DEFAULT 'pending';
