-- AgentForge X Database Schema
-- Production-ready PostgreSQL Schema for Supabase

-- Enable UUID extension if not enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- USERS TABLE
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT UNIQUE NOT NULL,
    name TEXT,
    avatar_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- AGENTS TABLE
CREATE TABLE IF NOT EXISTS agents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    type TEXT NOT NULL, -- 'Research', 'Coding', 'Sales', 'Support', 'Marketing'
    status TEXT NOT NULL DEFAULT 'Idle' CHECK (status IN ('Running', 'Paused', 'Idle', 'Error')),
    performance INT DEFAULT 100 CHECK (performance >= 0 AND performance <= 100),
    avatar TEXT,
    last_activity TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    interactions INT DEFAULT 0,
    error_rate NUMERIC(5,2) DEFAULT 0.00,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- WORKFLOWS TABLE
CREATE TABLE IF NOT EXISTS workflows (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    trigger TEXT NOT NULL,
    actions TEXT[] NOT NULL DEFAULT '{}',
    status TEXT NOT NULL DEFAULT 'Idle' CHECK (status IN ('Active', 'Running', 'Paused', 'Idle', 'Error')),
    success_rate INT DEFAULT 100 CHECK (success_rate >= 0 AND success_rate <= 100),
    runs_count INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- TASKS TABLE
CREATE TABLE IF NOT EXISTS tasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    priority TEXT NOT NULL DEFAULT 'Medium' CHECK (priority IN ('Low', 'Medium', 'High', 'Critical')),
    status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'In Progress', 'Completed')),
    assigned_agent_id UUID REFERENCES agents(id) ON DELETE SET NULL,
    due_date TIMESTAMP WITH TIME ZONE,
    progress INT DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- NOTIFICATIONS TABLE
CREATE TABLE IF NOT EXISTS notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    type TEXT NOT NULL DEFAULT 'system' CHECK (type IN ('system', 'agent', 'workflow', 'security')),
    severity TEXT NOT NULL DEFAULT 'info' CHECK (severity IN ('info', 'success', 'warning', 'critical')),
    read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RESEARCH REPORTS TABLE
CREATE TABLE IF NOT EXISTS research_reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    summary TEXT NOT NULL,
    details TEXT NOT NULL,
    trend_rate INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- MEMORY RECORDS TABLE
CREATE TABLE IF NOT EXISTS memory_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('Research', 'Business', 'Customer Data', 'Product Knowledge', 'Internal Operations')),
    content TEXT NOT NULL,
    keywords TEXT[] DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ANALYTICS TABLE
CREATE TABLE IF NOT EXISTS analytics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    metric_name TEXT NOT NULL,
    value NUMERIC(12,2) NOT NULL,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- VOICE LOGS TABLE
CREATE TABLE IF NOT EXISTS voice_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    transcript TEXT NOT NULL,
    command TEXT,
    confidence NUMERIC(4,3),
    status TEXT NOT NULL DEFAULT 'success' CHECK (status IN ('success', 'failed', 'ignored')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- INDEXES FOR PERFORMANCE
CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status);
CREATE INDEX IF NOT EXISTS idx_agents_status ON agents(status);
CREATE INDEX IF NOT EXISTS idx_notifications_created ON notifications(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_memory_category ON memory_records(category);

-- SEED DATA
-- Insert default agents
INSERT INTO agents (name, type, status, performance, avatar, interactions, error_rate) VALUES
('Apex-Coder', 'Coding', 'Running', 98, 'https://api.dicebear.com/7.x/bottts/svg?seed=apex', 12450, 0.45),
('Aegis-Sec', 'Support', 'Running', 99, 'https://api.dicebear.com/7.x/bottts/svg?seed=aegis', 8900, 0.12),
('Atlas-Data', 'Research', 'Running', 95, 'https://api.dicebear.com/7.x/bottts/svg?seed=atlas', 15682, 1.20),
('Nova-Promo', 'Marketing', 'Paused', 92, 'https://api.dicebear.com/7.x/bottts/svg?seed=nova', 5420, 2.10),
('Helios-Leads', 'Sales', 'Idle', 88, 'https://api.dicebear.com/7.x/bottts/svg?seed=helios', 3120, 3.40)
ON CONFLICT DO NOTHING;

-- Insert default workflows
INSERT INTO workflows (name, trigger, actions, status, success_rate, runs_count) VALUES
('CI/CD Code Analysis & Deployment', 'On Git Push to Main', ARRAY['Compile code', 'Run unit tests', 'Static analysis scan', 'Deploy to Staging'], 'Active', 97, 412),
('Sales Lead Generation Pipeline', 'Daily Cron (08:00 AM)', ARRAY['Scrape LinkedIn profiles', 'Verify email addresses', 'Insert into Hubspot', 'Send cold outreach'], 'Active', 91, 128),
('Customer Support Sentiment Triage', 'Incoming Help Ticket', ARRAY['Extract text keywords', 'Analyze sentiment polarity', 'Assign to agent pool', 'Generate draft reply'], 'Running', 99, 1420),
('Weekly Intelligence Briefing Generator', 'Weekly Cron (Fri 04:00 PM)', ARRAY['Aggregate market research', 'Summarize key developments', 'Format PDF report', 'Slack report to execs'], 'Idle', 96, 52)
ON CONFLICT DO NOTHING;

-- Insert default tasks
INSERT INTO tasks (title, priority, status, assigned_agent_id, due_date, progress) VALUES
('Optimize database indexes for scaling', 'High', 'In Progress', (SELECT id FROM agents WHERE name='Apex-Coder' LIMIT 1), NOW() + INTERVAL '2 days', 65),
('Conduct penetration testing on API v3', 'Critical', 'Pending', (SELECT id FROM agents WHERE name='Aegis-Sec' LIMIT 1), NOW() + INTERVAL '1 day', 0),
('Compile competitor analysis report Q2', 'Medium', 'Completed', (SELECT id FROM agents WHERE name='Atlas-Data' LIMIT 1), NOW() - INTERVAL '1 day', 100),
('Design marketing landing page for AI Forge', 'Low', 'Pending', (SELECT id FROM agents WHERE name='Nova-Promo' LIMIT 1), NOW() + INTERVAL '5 days', 0)
ON CONFLICT DO NOTHING;

-- Insert default memories
INSERT INTO memory_records (title, category, content, keywords) VALUES
('Customer Retention Tactics v2', 'Business', 'Analysis of Q1 churn indicators shows pricing adjustments and lack of personalized onboarding are key drivers. Proposed action: initiate automated email onboarding campaigns led by Nova-Promo.', ARRAY['retention', 'churn', 'onboarding']),
('Standard REST API Guidelines', 'Product Knowledge', 'All internal endpoints must implement JWT authentication in the header, rate limit requests to 100/min per token, and return payloads matching JSON-API format.', ARRAY['api', 'guidelines', 'rest']),
('2026 AI Compute Cost Analysis', 'Research', 'GPU instances for H100 cards projected to drop by 14% in pricing. Recommended moving long-running training jobs to regional spots in us-central1 for cost reduction.', ARRAY['compute', 'gpu', 'costs'])
ON CONFLICT DO NOTHING;

-- Insert default research reports
INSERT INTO research_reports (title, category, summary, details, trend_rate) VALUES
('Agentic AI Growth Patterns in Enterprise', 'AI Industry Trends', 'A comprehensive report detailing the rise of autonomous agents over simple LLM wrappers in Fortune 500 workflows.', 'Enterprises are migrating from linear prompt-response models to multi-agent loops. Over 68% of companies surveyed planned active deployments of agentic workflows by Q3 2026. The key drivers are autonomous recovery from exceptions and multi-modal integrations.', 42),
('SaaS Pricing Optimization & Seat Models', 'Market Insights', 'Investigation into modern hybrid usage + seat licensing structures in enterprise SaaS platforms.', 'The seat-based model is undergoing a transition. High-productivity AI platforms are charging based on credits consumed or workflows executed, maintaining a lower base seat cost. This aligns price with actual business value generated by automation pipelines.', 18)
ON CONFLICT DO NOTHING;
