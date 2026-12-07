-- Design Plastic Surgery — Supabase PostgreSQL Schema
-- Run this in Supabase SQL Editor to enable live cloud persistence

create extension if not exists "pgcrypto";

-- 1. Consultation Requests (Smart Booking Flow)
create table if not exists public.consultations (
  id uuid primary key default gen_random_uuid(),
  reference_code text unique not null,
  consultation_type text not null,
  procedure_interest text not null,
  preferred_date date not null,
  preferred_time_window text not null,
  full_name text not null,
  email text not null,
  phone text not null,
  preferred_language text not null default 'en',
  notes text default '',
  consent_privacy boolean not null default false,
  consent_medical_notice boolean not null default false,
  status text not null default 'new' check (status in ('new', 'reviewing', 'contacted', 'scheduled', 'archived')),
  ai_summary text default '',
  ai_priority text default 'standard',
  source text default 'web_booking',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. General Contact Inquiries & AI Concierge Leads
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text default '',
  subject text not null,
  procedure_interest text default 'General',
  message text not null,
  channel text not null default 'contact_form' check (channel in ('contact_form', 'ai_concierge')),
  status text not null default 'new' check (status in ('new', 'in_progress', 'resolved', 'archived')),
  ai_category text default 'general_inquiry',
  ai_suggested_reply text default '',
  created_at timestamptz not null default now()
);

-- 3. CMS Content & Procedure Overrides
create table if not exists public.cms_entries (
  id text primary key,
  category text not null,
  payload jsonb not null,
  updated_by text default 'system',
  updated_at timestamptz not null default now()
);

-- 4. Media Asset Register (Section 7 Policy Compliance)
create table if not exists public.asset_register (
  id text primary key,
  asset_url text not null,
  original_source text not null,
  licensing_info text not null,
  subject_identification text not null,
  permission_status text not null check (permission_status in ('verified_owned', 'licensed_illustrative', 'pending_clinic_approval', 'restricted')),
  intended_placement text not null,
  verified_at timestamptz,
  created_at timestamptz not null default now()
);

-- 5. Admin Security Audit Logs
create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor text not null,
  role text not null,
  action text not null,
  target text default '',
  ip_address text default 'unknown',
  created_at timestamptz not null default now()
);

-- Row Level Security (Lock down public access; service role handles server routes)
alter table public.consultations enable row level security;
alter table public.inquiries enable row level security;
alter table public.cms_entries enable row level security;
alter table public.asset_register enable row level security;
alter table public.audit_logs enable row level security;
