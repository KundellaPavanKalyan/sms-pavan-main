/*
  Seed demo login credentials for the frontend.

  The app's LoginPage fetches from:
    /rest/v1/login_credentials?username=eq.<username>&role=eq.<role>

  And then checks `user.password` in plain text.
*/

-- Ensure anon/authenticated can read login_credentials via PostgREST
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON TABLE public.login_credentials TO anon, authenticated;

-- Make sure RLS + policy allow SELECT from PostgREST
ALTER TABLE public.login_credentials ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can read login credentials" ON public.login_credentials;
CREATE POLICY "Anyone can read login credentials"
  ON public.login_credentials
  FOR SELECT
  USING (true);

-- Seed demo accounts expected by LoginPage demo credentials
INSERT INTO public.login_credentials (username, password, role, email)
VALUES
  ('admin', 'password123', 'admin', 'admin@fmrschool.edu'),
  ('staff', 'password123', 'staff', 'staff@fmrschool.edu'),
  ('parent', 'password123', 'parent', 'parent@fmrschool.edu')
ON CONFLICT (username) DO UPDATE
SET
  password = EXCLUDED.password,
  role = EXCLUDED.role,
  email = EXCLUDED.email;

