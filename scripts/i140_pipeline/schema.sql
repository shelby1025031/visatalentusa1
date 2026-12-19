-- I-140 Quarterly Statistics table
-- Stores USCIS quarterly I-140 petition data by EB category
-- Source: USCIS Immigration and Citizenship Data (quarterly XLSX files)

CREATE TABLE IF NOT EXISTS i140_quarterly_stats (
    id BIGSERIAL PRIMARY KEY,
    fiscal_year INT NOT NULL,
    quarter INT NOT NULL CHECK (quarter BETWEEN 1 AND 4),
    category TEXT NOT NULL,
    category_label TEXT,
    received INT DEFAULT 0,
    approved INT DEFAULT 0,
    denied INT DEFAULT 0,
    pending INT DEFAULT 0,
    approval_rate FLOAT,
    source_file TEXT,
    data_as_of DATE,
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE (fiscal_year, quarter, category)
);

-- Index for common queries
CREATE INDEX IF NOT EXISTS idx_i140_fy_q ON i140_quarterly_stats (fiscal_year, quarter);
CREATE INDEX IF NOT EXISTS idx_i140_category ON i140_quarterly_stats (category);

-- Read-only access for anon key (same pattern as h1b tables)
-- Note: Adjust based on existing RLS policies
ALTER TABLE i140_quarterly_stats ENABLE ROW LEVEL SECURITY;

-- Allow public read access
CREATE POLICY "Public read access" ON i140_quarterly_stats
    FOR SELECT USING (true);
