-- HUE CRAFT VR - SUPABASE DATABASE SCHEMA
-- This script sets up tables, Row Level Security (RLS) policies, and database triggers.
-- Run this in the SQL Editor of your Supabase dashboard.

-- 1. Create Profiles Table (extends Supabase Auth users)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    username TEXT UNIQUE,
    avatar_url TEXT,
    points INTEGER DEFAULT 0 NOT NULL,
    completed_tutorials TEXT[] DEFAULT '{}'::TEXT[] NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable RLS for Profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- 2. Create Quiz Scores Table
CREATE TABLE IF NOT EXISTS public.quiz_scores (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    username TEXT, -- fall back for guests
    village_id TEXT NOT NULL,
    score INTEGER NOT NULL CHECK (score >= 0 AND score <= 5),
    completed_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable RLS for Quiz Scores
ALTER TABLE public.quiz_scores ENABLE ROW LEVEL SECURITY;

-- 3. Create Rewards Table
CREATE TABLE IF NOT EXISTS public.rewards (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    username TEXT, -- fall back for guests
    reward_type TEXT NOT NULL, -- 'homestay', 'cafe', 'souvenir', 'tour'
    discount_code TEXT NOT NULL UNIQUE,
    qr_code_data TEXT NOT NULL,
    claimed_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable RLS for Rewards
ALTER TABLE public.rewards ENABLE ROW LEVEL SECURITY;

-- 4. Create Community Posts Table
CREATE TABLE IF NOT EXISTS public.community_posts (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    username TEXT NOT NULL,
    content TEXT NOT NULL,
    image_url TEXT,
    likes INTEGER DEFAULT 0 NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable RLS for Community Posts
ALTER TABLE public.community_posts ENABLE ROW LEVEL SECURITY;

-- --- SECURITY POLICIES (RLS) ---

-- Profiles policies
CREATE POLICY "Public profiles are viewable by everyone" ON public.profiles
    FOR SELECT USING (true);

CREATE POLICY "Users can update their own profiles" ON public.profiles
    FOR UPDATE USING (auth.uid() = id);

-- Quiz Scores policies (Allows guests & authenticated users to save their scores)
CREATE POLICY "Anyone can view quiz scores" ON public.quiz_scores
    FOR SELECT USING (true);

CREATE POLICY "Anyone can insert quiz scores" ON public.quiz_scores
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Users can delete their own quiz scores" ON public.quiz_scores
    FOR DELETE USING (auth.uid() = user_id);

-- Rewards policies (Vouchers are private to the user/session, but readable for validation)
CREATE POLICY "Anyone can view rewards" ON public.rewards
    FOR SELECT USING (true);

CREATE POLICY "Anyone can insert rewards" ON public.rewards
    FOR INSERT WITH CHECK (true);

-- Community Posts policies
CREATE POLICY "Anyone can view community posts" ON public.community_posts
    FOR SELECT USING (true);

CREATE POLICY "Anyone can insert community posts" ON public.community_posts
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Anyone can update posts to like them" ON public.community_posts
    FOR UPDATE USING (true);

CREATE POLICY "Users can delete their own posts" ON public.community_posts
    FOR DELETE USING (auth.uid() = user_id OR user_id IS NULL); -- allows deleting guest posts too if required by user session

-- --- TRIGGERS AND FUNCTIONS FOR PROFILE CREATION ---

-- Trigger to automatically create a profile record when a user signs up via Supabase Auth
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, username, avatar_url, points)
    VALUES (
        new.id,
        COALESCE(new.raw_user_meta_data->>'username', 'Artisan_' || substring(new.id::text from 1 for 6)),
        new.raw_user_meta_data->>'avatar_url',
        0
    )
    ON CONFLICT (id) DO NOTHING;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
