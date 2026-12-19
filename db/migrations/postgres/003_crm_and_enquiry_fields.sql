-- ============================================================================
-- Vebzio Studio — PostgreSQL / Supabase Migration 003 (Industry, Timeline & CRM)
-- ============================================================================

ALTER TABLE public.enquiries
  ADD COLUMN IF NOT EXISTS industry TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS expected_timeline TEXT NOT NULL DEFAULT '';

ALTER TABLE public.enquiries DROP CONSTRAINT IF EXISTS enquiries_solution_type_check;
ALTER TABLE public.enquiries ADD CONSTRAINT enquiries_solution_type_check CHECK (solution_type IN (
  'Website Development',
  'Static Website',
  'Dynamic Website',
  'Web Application',
  'Custom Software',
  'Mobile App',
  'IT Consulting',
  'E-Commerce',
  'AI Automation & BI',
  'Technical SEO'
));

ALTER TABLE public.enquiries DROP CONSTRAINT IF EXISTS enquiries_budget_range_check;
ALTER TABLE public.enquiries ADD CONSTRAINT enquiries_budget_range_check CHECK (budget_range IN (
  'Under ₹25,000',
  '₹25,000 – ₹75,000',
  '₹75,000 – ₹2,00,000',
  '₹2,00,000 – ₹5,00,000',
  '₹5,00,000+ / Enterprise',
  'To be discussed'
));

ALTER TABLE public.enquiries DROP CONSTRAINT IF EXISTS enquiries_status_check;
ALTER TABLE public.enquiries ADD CONSTRAINT enquiries_status_check CHECK (status IN (
  'NEW',
  'CONTACTED',
  'QUALIFIED',
  'REVIEWING',
  'SCOPED',
  'PROPOSAL_SENT',
  'NEGOTIATION',
  'WON',
  'LOST',
  'ARCHIVED'
));

