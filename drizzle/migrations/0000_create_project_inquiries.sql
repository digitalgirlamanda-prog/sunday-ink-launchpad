CREATE TABLE public.project_inquiries (
  id uuid PRIMARY KEY,
  created_at timestamptz NOT NULL DEFAULT now(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 100),
  business text NOT NULL CHECK (char_length(business) BETWEEN 1 AND 150),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 255),
  url text NOT NULL DEFAULT '' CHECK (char_length(url) <= 500),
  need text NOT NULL CHECK (need IN ('Website','Branding','Website + Brand','Vacation Rental Direct Booking','Social','Not sure')),
  budget text NOT NULL CHECK (budget IN ('Under $1,000','$1,000 – $1,500','$1,500 – $2,500','$2,500 – $5,000','$5,000+','Not sure yet')),
  details text NOT NULL CHECK (char_length(details) BETWEEN 1 AND 5000)
);
GRANT INSERT ON public.project_inquiries TO anon, authenticated;
GRANT ALL ON public.project_inquiries TO service_role;
ALTER TABLE public.project_inquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors can submit a project inquiry" ON public.project_inquiries FOR INSERT TO anon, authenticated WITH CHECK (true);
COMMENT ON TABLE public.project_inquiries IS 'Private project briefs. Visitors may insert only; read access is restricted to the Cloud console and privileged service role.';