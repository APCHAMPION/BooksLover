-- add is_admin to profiles and enforce admin-only writes on blogs via RLS

-- 1) Add is_admin boolean to profiles if missing
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'profiles' AND column_name = 'is_admin'
  ) THEN
    ALTER TABLE public.profiles
      ADD COLUMN is_admin boolean NOT NULL DEFAULT false;
  END IF;
END$$;

-- 2) Ensure RLS is enabled on blogs
ALTER TABLE public.blogs ENABLE ROW LEVEL SECURITY;

-- 3) Admin-only write policies on blogs
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='blogs' AND policyname='blogs_insert_admin_only'
  ) THEN
    CREATE POLICY blogs_insert_admin_only ON public.blogs
      FOR INSERT TO authenticated
      WITH CHECK (
        auth.uid() = author_id
        AND EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.is_admin = true)
      );
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='blogs' AND policyname='blogs_update_admin_only'
  ) THEN
    CREATE POLICY blogs_update_admin_only ON public.blogs
      FOR UPDATE TO authenticated
      USING (
        auth.uid() = author_id
        AND EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.is_admin = true)
      )
      WITH CHECK (
        auth.uid() = author_id
        AND EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.is_admin = true)
      );
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='blogs' AND policyname='blogs_delete_admin_only'
  ) THEN
    CREATE POLICY blogs_delete_admin_only ON public.blogs
      FOR DELETE TO authenticated
      USING (
        auth.uid() = author_id
        AND EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.is_admin = true)
      );
  END IF;
END $$;

-- 4) Keep reads open unless you already restrict them
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='blogs' AND policyname='blogs_select_all'
  ) THEN
    CREATE POLICY blogs_select_all ON public.blogs
      FOR SELECT TO public
      USING (true);
  END IF;
END $$;

-- 5) Optional helper to grant admin to a specific email; edit and run this block once.
-- DO $grant$
-- DECLARE
--   target_email text := 'you@example.com'; -- set your email
-- BEGIN
--   UPDATE public.profiles p
--     SET is_admin = true
--   FROM auth.users u
--   WHERE p.id = u.id AND u.email = target_email;
-- END $grant$;
