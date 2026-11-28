/*
# Create enquiries table for the website enquiry form

1. New Tables
- `enquiries` — stores business enquiries submitted through the public
  "Tell Us What You're Looking For" form and the product "Enquire Now" modals.
  - `id` (uuid, primary key, auto-generated)
  - `full_name` (text, not null) — person submitting the enquiry
  - `company_name` (text, optional) — the enquirer's company
  - `email` (text, not null) — reply-to email address
  - `phone` (text, not null) — contact phone number
  - `machinery_interest` (text, not null) — machine or category of interest
  - `quantity` (text, optional) — requested quantity
  - `delivery_location` (text, optional) — city/country for delivery
  - `message` (text, optional) — free-form enquiry message
  - `created_at` (timestamptz, defaults to now)

2. Security
- Row Level Security is ENABLED on `enquiries`.
- The website has no sign-in: visitors submit enquiries anonymously.
- The public may only INSERT. No SELECT, UPDATE or DELETE privileges are
  granted to anon or authenticated, so submitted enquiries can only be read
  by the database owner (e.g. via a dashboard or service connection later).
- Grant is column-restricted to exactly the fields the form submits.
- Policy `Public can submit enquiries` allows INSERT to anon, authenticated
  with WITH CHECK (true) — appropriate because the form is intentionally
  public and the table exposes no readable data.

3. Notes
- Single-tenant, no-auth schema: no user_id column and no auth.uid() usage.
- No indexes beyond the primary key are needed at launch; add one on
  created_at if enquiry volume grows.
*/

CREATE TABLE IF NOT EXISTS enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  company_name text,
  email text NOT NULL,
  phone text NOT NULL,
  machinery_interest text NOT NULL,
  quantity text,
  delivery_location text,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;

GRANT INSERT (full_name, company_name, email, phone, machinery_interest, quantity, delivery_location, message)
  ON enquiries TO anon, authenticated;

DROP POLICY IF EXISTS "Public can submit enquiries" ON enquiries;

CREATE POLICY "Public can submit enquiries"
ON enquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);
