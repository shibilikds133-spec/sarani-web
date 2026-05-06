-- =============================================================================
-- Security Hardening Migration
-- Fixes Supabase advisor warnings without breaking any existing functionality.
-- =============================================================================


-- -----------------------------------------------------------------------------
-- 1. Fix set_updated_at() — mutable search_path
--
-- The original function had no search_path set, leaving it vulnerable to
-- search_path injection. We also REVOKE EXECUTE from anon/authenticated:
-- trigger functions fire through the trigger system, not via EXECUTE grants,
-- so revoking is safe and prevents direct RPC calls.
-- -----------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SECURITY INVOKER            -- does not need elevated privileges
SET search_path = public    -- fixed search_path prevents injection
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.set_updated_at() FROM anon, authenticated;


-- -----------------------------------------------------------------------------
-- 2. Fix handle_new_user() — SECURITY DEFINER callable by anon/authenticated
--
-- This is a trigger function (fires on INSERT into auth.users). It must remain
-- SECURITY DEFINER so it can INSERT into public.profiles bypassing RLS.
-- However, direct RPC calls from anon/authenticated are blocked by revoking
-- the EXECUTE privilege. Triggers fire via the trigger system — not EXECUTE —
-- so this revoke does NOT prevent the trigger from working.
-- -----------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public    -- already set; re-stated explicitly for clarity
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, avatar_url, role, status)
  VALUES (
    NEW.id,
    coalesce(NEW.email, ''),
    NEW.raw_user_meta_data ->> 'full_name',
    NEW.raw_user_meta_data ->> 'avatar_url',
    'user',
    'pending'
  )
  ON CONFLICT (id) DO UPDATE SET
    email      = excluded.email,
    full_name  = coalesce(public.profiles.full_name,  excluded.full_name),
    avatar_url = coalesce(public.profiles.avatar_url, excluded.avatar_url);

  RETURN NEW;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM anon, authenticated;


-- -----------------------------------------------------------------------------
-- 3. is_admin() — intentionally NOT revoked
--
-- is_admin() is SECURITY DEFINER with search_path already fixed.
-- PostgreSQL requires EXECUTE privilege to evaluate functions used inside RLS
-- USING / WITH CHECK clauses for the calling role. Revoking EXECUTE from anon/
-- authenticated would cause every RLS policy that calls is_admin() to fail
-- with "permission denied", breaking all admin-gated policies across articles,
-- issues, categories, tags, media, settings, and storage.
--
-- The function itself exposes no sensitive data (returns boolean only, scoped
-- to the calling user's own auth.uid()). This warning is a known false positive
-- for RLS helper functions in Supabase.
-- -----------------------------------------------------------------------------


-- -----------------------------------------------------------------------------
-- 4. Remove public storage SELECT (listing) policies
--
-- The 4 policies below allowed any user to LIST all objects in public buckets
-- via the Supabase Storage API (/storage/v1/object/list/<bucket>).
--
-- PUBLIC URL ACCESS IS NOT AFFECTED: Supabase serves objects from public
-- buckets via /storage/v1/object/public/<bucket>/<path> without checking RLS.
-- Dropping these policies only closes the directory-listing attack surface.
--
-- Admin upload/update/delete policies are preserved (they use is_admin()).
-- -----------------------------------------------------------------------------

DROP POLICY IF EXISTS "Public read issue-covers"    ON storage.objects;
DROP POLICY IF EXISTS "Public read article-covers"  ON storage.objects;
DROP POLICY IF EXISTS "Public read editor-images"   ON storage.objects;
DROP POLICY IF EXISTS "Public read author-avatars"  ON storage.objects;


-- =============================================================================
-- NOTE — Auth password protection (Issue #4 in the task)
--
-- Enabling "Leaked Password Protection" and strong password rules cannot be
-- done via SQL migrations. These must be configured in the Supabase Dashboard:
--
--   Dashboard → Authentication → Providers → Email → Password settings
--     ✅ Enable "Leaked Password Protection" (HaveIBeenPwned check)
--     ✅ Minimum password length: 10+
--     ✅ Require uppercase, number, special character
-- =============================================================================
