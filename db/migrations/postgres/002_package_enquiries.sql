-- ============================================================================
-- Vebzio Studio — PostgreSQL / Supabase Migration 002 (Pricing Package Metadata)
-- ============================================================================

ALTER TABLE public.enquiries
  ADD COLUMN IF NOT EXISTS package_category TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS package_name TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS package_price TEXT NOT NULL DEFAULT '';

