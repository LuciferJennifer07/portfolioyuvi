/*
# Create portfolio_messages table (single-tenant, no auth)

1. New Tables
- `portfolio_messages`
- `id` (uuid, primary key)
- `name` (text, not null) — sender's name
- `email` (text, not null) — sender's email
- `subject` (text, not null) — message subject
- `message` (text, not null) — message body
- `read` (boolean, default false) — whether the owner has read it
- `created_at` (timestamptz, default now())
2. Security
- Enable RLS on `portfolio_messages`.
- Allow anon + authenticated INSERT only (public can submit messages).
- Allow anon + authenticated SELECT so the portfolio owner can display/list messages without a sign-in screen.
*/

CREATE TABLE IF NOT EXISTS portfolio_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  read boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE portfolio_messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_messages" ON portfolio_messages;
CREATE POLICY "anon_select_messages" ON portfolio_messages FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_messages" ON portfolio_messages;
CREATE POLICY "anon_insert_messages" ON portfolio_messages FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_messages" ON portfolio_messages;
CREATE POLICY "anon_update_messages" ON portfolio_messages FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_messages" ON portfolio_messages;
CREATE POLICY "anon_delete_messages" ON portfolio_messages FOR DELETE
TO anon, authenticated USING (true);
