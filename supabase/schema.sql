create extension if not exists pgcrypto;

create table if not exists visitor_sessions (
  id uuid primary key default gen_random_uuid(),
  session_id text unique not null,
  locale text,
  landing_page text,
  referrer text,
  user_agent text,
  started_at timestamptz default now(),
  ended_at timestamptz
);

create table if not exists booking_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  offer_key text,
  offer_title text,
  arrival_date date,
  travelers integer default 1,
  lodging_style text,
  preferred_language text,
  notes text,
  budget text,
  full_name text,
  phone text,
  estimate_eur numeric,
  locale text,
  source text default 'website'
);

create table if not exists contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  full_name text,
  email text,
  phone text,
  message text,
  locale text,
  source text default 'website'
);

create or replace view admin_recent_activity as
select
  'session' as item_type,
  session_id as item_ref,
  started_at as activity_at,
  locale,
  landing_page as details
from visitor_sessions
union all
select
  'booking' as item_type,
  coalesce(offer_title, offer_key) as item_ref,
  created_at as activity_at,
  locale,
  coalesce(full_name, phone, 'website lead') as details
from booking_requests
union all
select
  'contact' as item_type,
  coalesce(full_name, email, phone, 'contact lead') as item_ref,
  created_at as activity_at,
  locale,
  source as details
from contact_messages;
