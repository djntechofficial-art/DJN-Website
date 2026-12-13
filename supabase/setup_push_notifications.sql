-- ==============================================================================
-- DJN TECH: PWA WEB PUSH NOTIFICATIONS SCHEMA & REALTIME SETUP
-- ==============================================================================
-- Run this script in the Supabase Dashboard SQL Editor:
-- https://supabase.com/dashboard/project/rudqiwifokllmjpfcnbp/sql
-- ==============================================================================

-- 1. PUSH SUBSCRIPTIONS TABLE
CREATE TABLE IF NOT EXISTS public.push_subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  endpoint TEXT NOT NULL UNIQUE,
  p256dh TEXT NOT NULL,
  auth TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'customer' CHECK (role IN ('customer', 'admin')),
  user_email TEXT,
  user_agent TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_push_subscriptions_role_active
  ON public.push_subscriptions (role, is_active);

-- 2. OFFER BROADCAST HISTORY TABLE
CREATE TABLE IF NOT EXISTS public.offer_notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  url TEXT NOT NULL DEFAULT '/',
  sent_count INTEGER NOT NULL DEFAULT 0,
  failed_count INTEGER NOT NULL DEFAULT 0,
  created_by TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_offer_notifications_created_at
  ON public.offer_notifications (created_at DESC);

-- 3. ENABLE ROW LEVEL SECURITY (Private by default; accessed via Edge Function service_role)
ALTER TABLE public.push_subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.offer_notifications ENABLE ROW LEVEL SECURITY;

-- Allow authenticated/public reads on offer_notifications history only if needed;
-- push_subscriptions has NO public SELECT policy so subscriber keys remain private.
DROP POLICY IF EXISTS "No public read on push_subscriptions" ON public.push_subscriptions;

-- 4. ENABLE SUPABASE REALTIME FOR INSTANT IN-APP ADMIN CHIME & LIVE REFRESH
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'orders'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.orders;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'trade_in_requests'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.trade_in_requests;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'repair_requests'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.repair_requests;
  END IF;
EXCEPTION
  WHEN OTHERS THEN
    RAISE NOTICE 'Realtime publication notice: %', SQLERRM;
END $$;
