-- Phase 1: Add student fields and scoring table
-- Safe ALTER TABLE — only adds new nullable columns

-- 1. Extend profiles for student identity
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS school_name text;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS class_name  text;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS roll_number text;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS is_student  boolean DEFAULT false;

-- 2. Extend articles for optional student author link
ALTER TABLE public.articles ADD COLUMN IF NOT EXISTS author_id     uuid REFERENCES public.profiles(id) ON DELETE SET NULL;
ALTER TABLE public.articles ADD COLUMN IF NOT EXISTS school_name   text;
ALTER TABLE public.articles ADD COLUMN IF NOT EXISTS student_class text;

-- 3. Create article_scores table
CREATE TABLE IF NOT EXISTS public.article_scores (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  article_id       uuid NOT NULL REFERENCES public.articles(id) ON DELETE CASCADE,
  quality_score    int  CHECK (quality_score BETWEEN 0 AND 10),
  creativity_score int  CHECK (creativity_score BETWEEN 0 AND 10),
  language_score   int  CHECK (language_score BETWEEN 0 AND 10),
  final_score      int,
  notes            text,
  created_at       timestamptz DEFAULT now(),
  updated_at       timestamptz DEFAULT now(),
  UNIQUE (article_id)
);

-- 4. RLS for article_scores
ALTER TABLE public.article_scores ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Public read scores' AND tablename = 'article_scores') THEN
    CREATE POLICY "Public read scores" ON public.article_scores FOR SELECT USING (true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Admin manage scores' AND tablename = 'article_scores') THEN
    CREATE POLICY "Admin manage scores" ON public.article_scores FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());
  END IF;
END $$;
