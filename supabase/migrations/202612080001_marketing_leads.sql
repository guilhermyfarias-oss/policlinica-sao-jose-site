-- Base de contatos comerciais com autorização explícita.
-- NÃO armazenar especialidade, exame, diagnóstico, sintomas ou qualquer dado assistencial nesta tabela.
create extension if not exists pgcrypto;

create table if not exists public.marketing_leads (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 100),
  email text null check (email is null or char_length(email) <= 200),
  phone text null check (phone is null or char_length(phone) <= 20),
  marketing_consent boolean not null default false check (marketing_consent = true),
  privacy_notice_version text not null,
  consent_text_version text not null,
  consented_at timestamptz not null,
  consent_method text not null default 'website_form',
  utm_source text null, utm_medium text null, utm_campaign text null,
  referrer_host text null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists marketing_leads_created_at_idx on public.marketing_leads (created_at desc);
create index if not exists marketing_leads_campaign_idx on public.marketing_leads (utm_campaign);

alter table public.marketing_leads enable row level security;
-- Nenhuma policy pública: leitura/escrita somente pelo backend com service role.
revoke all on public.marketing_leads from anon, authenticated;
grant all on public.marketing_leads to service_role;

comment on table public.marketing_leads is 'Contatos para comunicações promocionais mediante consentimento. Não incluir dados de saúde.';
