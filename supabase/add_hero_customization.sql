-- ============================================================================
-- DJN TECH - HERO SECTION CUSTOMIZATION & SITE ASSETS BUCKET
-- Run this once in your Supabase Dashboard SQL Editor:
-- https://supabase.com/dashboard/project/rudqiwifokllmjpfcnbp/sql
-- ============================================================================

-- 1. ADD HERO CUSTOMIZATION COLUMNS TO public.site_config
ALTER TABLE public.site_config
  ADD COLUMN IF NOT EXISTS hero_primary_cta TEXT DEFAULT 'Shop Consoles',
  ADD COLUMN IF NOT EXISTS hero_secondary_cta TEXT DEFAULT 'Browse Discs',
  ADD COLUMN IF NOT EXISTS hero_slides JSONB DEFAULT '[]'::jsonb;

-- 2. ALIGN LEGACY SEED COPY (ONLY IF STILL ON THE OLD INITIAL DEFAULT)
UPDATE public.site_config
SET
  hero_headline = 'PlayStation 5, controllers & certified games.',
  hero_subheadline = 'Brand new consoles, genuine accessories, and verified pre-owned games tested in-house before dispatch.'
WHERE id = 'default'
  AND hero_headline = 'Consoles, Controllers & Pre-Owned Games'
  AND (hero_slides IS NULL OR hero_slides = '[]'::jsonb);

-- 3. CREATE PERMANENT PUBLIC BUCKET 'site-assets' FOR HERO IMAGES
INSERT INTO storage.buckets (id, name, public)
VALUES ('site-assets', 'site-assets', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- 4. STORAGE RLS POLICIES FOR 'site-assets'
DROP POLICY IF EXISTS "Public Read on site-assets" ON storage.objects;
CREATE POLICY "Public Read on site-assets"
ON storage.objects
FOR SELECT
TO public
USING (bucket_id = 'site-assets');

DROP POLICY IF EXISTS "Public Uploads on site-assets" ON storage.objects;
CREATE POLICY "Public Uploads on site-assets"
ON storage.objects
FOR INSERT
TO public
WITH CHECK (bucket_id = 'site-assets');

DROP POLICY IF EXISTS "Public Update on site-assets" ON storage.objects;
CREATE POLICY "Public Update on site-assets"
ON storage.objects
FOR UPDATE
TO public
USING (bucket_id = 'site-assets');

DROP POLICY IF EXISTS "Public Delete on site-assets" ON storage.objects;
CREATE POLICY "Public Delete on site-assets"
ON storage.objects
FOR DELETE
TO public
USING (bucket_id = 'site-assets');
