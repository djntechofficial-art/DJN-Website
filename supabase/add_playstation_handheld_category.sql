-- Migration: Allow 'playstation_handheld' in public.products category check constraint
-- Run this once in the Supabase Dashboard SQL Editor before saving PlayStation Handheld products.

DO $$
DECLARE
  constraint_name text;
BEGIN
  SELECT c.conname INTO constraint_name
  FROM pg_constraint c
  WHERE c.conrelid = 'public.products'::regclass
    AND c.contype = 'c'
    AND pg_get_constraintdef(c.oid) ILIKE '%category%';

  IF constraint_name IS NOT NULL THEN
    EXECUTE format('ALTER TABLE public.products DROP CONSTRAINT %I', constraint_name);
  END IF;
END $$;

ALTER TABLE public.products
  ADD CONSTRAINT products_category_check
  CHECK (category IN ('consoles', 'playstation_handheld', 'controllers', 'preowned_games', 'accessories'));
