-- ============================================================================
-- Vebzio Studio — SQLite Migration 003 (Industry, Timeline & CRM Pipeline)
-- ============================================================================

CREATE TABLE enquiries_v3 (
  id TEXT PRIMARY KEY,
  user_id TEXT DEFAULT NULL REFERENCES users(id) ON DELETE SET NULL,
  full_name TEXT NOT NULL CHECK (length(trim(full_name)) >= 2 AND length(full_name) <= 120),
  email TEXT NOT NULL CHECK (length(email) <= 254),
  phone TEXT NOT NULL CHECK (length(phone) >= 8 AND length(phone) <= 24),
  company_name TEXT NOT NULL DEFAULT '' CHECK (length(company_name) <= 160),
  industry TEXT NOT NULL DEFAULT '' CHECK (length(industry) <= 100),
  city TEXT NOT NULL DEFAULT 'PAN India / Global' CHECK (city IN ('Kolhapur', 'Pune', 'Mumbai', 'Other Maharashtra', 'PAN India / Global')),
  solution_type TEXT NOT NULL CHECK (solution_type IN (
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
  )),
  budget_range TEXT NOT NULL DEFAULT 'To be discussed' CHECK (budget_range IN (
    'Under ₹25,000',
    '₹25,000 – ₹75,000',
    '₹75,000 – ₹2,00,000',
    '₹2,00,000 – ₹5,00,000',
    '₹5,00,000+ / Enterprise',
    'To be discussed'
  )),
  expected_timeline TEXT NOT NULL DEFAULT '' CHECK (length(expected_timeline) <= 80),
  package_category TEXT NOT NULL DEFAULT '',
  package_name TEXT NOT NULL DEFAULT '',
  package_price TEXT NOT NULL DEFAULT '',
  project_brief TEXT NOT NULL CHECK (length(trim(project_brief)) >= 15 AND length(project_brief) <= 3000),
  status TEXT NOT NULL DEFAULT 'NEW' CHECK (status IN (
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
  )),
  consent_accepted INTEGER NOT NULL CHECK (consent_accepted = 1),
  idempotency_key TEXT UNIQUE,
  source_ip_hash TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

INSERT INTO enquiries_v3 (
  id, user_id, full_name, email, phone, company_name, city,
  solution_type, budget_range, package_category, package_name, package_price,
  project_brief, status, consent_accepted, idempotency_key, source_ip_hash,
  created_at, updated_at
)
SELECT
  id, user_id, full_name, email, phone, company_name, city,
  solution_type, budget_range, package_category, package_name, package_price,
  project_brief, status, consent_accepted, idempotency_key, source_ip_hash,
  created_at, updated_at
FROM enquiries;

DROP TABLE enquiries;
ALTER TABLE enquiries_v3 RENAME TO enquiries;

CREATE INDEX idx_enquiries_created_at_id ON enquiries(created_at DESC, id DESC);
CREATE INDEX idx_enquiries_status_created ON enquiries(status, created_at DESC);
CREATE INDEX idx_enquiries_city ON enquiries(city);
CREATE INDEX idx_enquiries_user_id ON enquiries(user_id);
CREATE INDEX idx_enquiries_industry ON enquiries(industry);

