-- ============================================================================
-- Vebzio Studio — SQLite Migration 002 (Official Pricing Package Metadata)
-- ============================================================================

ALTER TABLE enquiries ADD COLUMN package_category TEXT NOT NULL DEFAULT '';
ALTER TABLE enquiries ADD COLUMN package_name TEXT NOT NULL DEFAULT '';
ALTER TABLE enquiries ADD COLUMN package_price TEXT NOT NULL DEFAULT '';

