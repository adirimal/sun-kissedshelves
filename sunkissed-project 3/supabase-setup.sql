-- Run this in your Supabase SQL Editor
-- Go to: Supabase Dashboard → SQL Editor → New Query → paste this → Run

-- 1. User data table
CREATE TABLE IF NOT EXISTS user_data (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid NOT NULL,
  key text NOT NULL,
  value text,
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id, key)
);

-- 2. Friend profiles table (public)
CREATE TABLE IF NOT EXISTS friend_profiles (
  id text PRIMARY KEY,
  friend_code text,
  name text,
  color_scheme text,
  items jsonb,
  published_at timestamptz DEFAULT now()
);

-- Add friend_code column if upgrading from older version
ALTER TABLE friend_profiles ADD COLUMN IF NOT EXISTS friend_code text;

-- 3. Friend requests table
CREATE TABLE IF NOT EXISTS friend_requests (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  from_id text NOT NULL,
  from_name text,
  to_id text NOT NULL,
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

-- 4. Disable Row Level Security on all tables
ALTER TABLE user_data DISABLE ROW LEVEL SECURITY;
ALTER TABLE friend_profiles DISABLE ROW LEVEL SECURITY;
ALTER TABLE friend_requests DISABLE ROW LEVEL SECURITY;

-- 5. Grant access
GRANT ALL ON user_data TO anon;
GRANT ALL ON user_data TO authenticated;
GRANT ALL ON friend_profiles TO anon;
GRANT ALL ON friend_profiles TO authenticated;
GRANT ALL ON friend_requests TO anon;
GRANT ALL ON friend_requests TO authenticated;

-- 6. Societies table (for Sunkissed Society feature)
CREATE TABLE IF NOT EXISTS societies (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  current_title text,
  type text DEFAULT 'books',
  creator_id text NOT NULL,
  creator_name text,
  members jsonb DEFAULT '[]',
  member_names jsonb DEFAULT '{}',
  progress integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE societies DISABLE ROW LEVEL SECURITY;
GRANT ALL ON societies TO anon;
GRANT ALL ON societies TO authenticated;

-- 7. Messages table (for friend messaging)
CREATE TABLE IF NOT EXISTS messages (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  conversation_id text NOT NULL,
  sender_id text NOT NULL,
  sender_name text,
  recipient_id text NOT NULL,
  content text NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS messages_conversation_idx ON messages(conversation_id);

ALTER TABLE messages DISABLE ROW LEVEL SECURITY;
GRANT ALL ON messages TO anon;
GRANT ALL ON messages TO authenticated;

-- 8. Society notes table
CREATE TABLE IF NOT EXISTS society_notes (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  society_id uuid NOT NULL,
  author_id text NOT NULL,
  author_name text,
  content text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- 9. Society diaries table
CREATE TABLE IF NOT EXISTS society_diaries (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  society_id uuid NOT NULL,
  author_id text NOT NULL,
  author_name text,
  content text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE society_notes DISABLE ROW LEVEL SECURITY;
ALTER TABLE society_diaries DISABLE ROW LEVEL SECURITY;
GRANT ALL ON society_notes TO anon;
GRANT ALL ON society_notes TO authenticated;
GRANT ALL ON society_diaries TO anon;
GRANT ALL ON society_diaries TO authenticated;
