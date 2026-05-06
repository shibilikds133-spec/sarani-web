-- Fix auth/authorization: add status column, update role constraint, update student profiles

-- 1. Add status column for student approval flow
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS status text DEFAULT 'approved';

-- 2. Update role constraint to include 'student'
ALTER TABLE public.profiles DROP CONSTRAINT IF EXISTS profiles_role_check;
ALTER TABLE public.profiles ADD CONSTRAINT profiles_role_check CHECK (role IN ('admin', 'editor', 'user', 'student'));

-- 3. Update existing student profiles: set role = 'student', status = 'approved'
UPDATE public.profiles SET role = 'student', status = 'approved' WHERE is_student = true AND role = 'user';

-- 4. Update profile trigger to default new users to role = 'user', status = 'pending'
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, avatar_url, role, status)
  VALUES (
    new.id,
    coalesce(new.email, ''),
    new.raw_user_meta_data ->> 'full_name',
    new.raw_user_meta_data ->> 'avatar_url',
    'user',
    'pending'
  )
  ON CONFLICT (id) DO UPDATE SET
    email = excluded.email,
    full_name = coalesce(public.profiles.full_name, excluded.full_name),
    avatar_url = coalesce(public.profiles.avatar_url, excluded.avatar_url);

  RETURN new;
END;
$$;
