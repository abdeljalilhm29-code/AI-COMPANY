# Database foundation (Supabase)

This repository contains the first PostgreSQL schema for AI-COMPANY. It is a code foundation only: no Supabase project is connected and no live data is stored yet.

## What the migration creates

- Companies and company membership with owner/admin/member roles.
- Ten company-scoped AI employee records.
- Persisted tasks, task dependencies, and task deliverables.
- Company decisions, durable company memory, and audit events.
- Product analysis records for the Product Lab.
- Row Level Security (RLS) policies to isolate each company's records.

## Before applying

1. Create or select a Supabase project only when you are ready to configure the backend.
2. Review `supabase/migrations/0001_initial_schema.sql`.
3. Apply the migration to a new project using the Supabase SQL Editor or the Supabase CLI.
4. Test with two separate authenticated users in two different companies. Verify that neither can read or modify the other's records.
5. Configure Storage separately only after reviewing tenant-scoped object policies. The first migration intentionally does not create an upload bucket.

## Important security notes

- Never commit `.env`, API keys, database passwords, or Supabase service-role keys.
- Browser clients may use only the public anon/publishable key; server-only secrets must remain server-side.
- RLS is required even if the application also filters by company ID.
- Employee execution, AI providers, and live market research are not connected by this schema.
- Do not treat demo UI content as real persisted records.
- Do not enable external messaging, ad publishing, or spending without explicit owner approval and tested integrations.

## Current status

Schema draft is committed for review. It has not yet been executed against a Supabase project, and no migration or security test has been run against a live database.

## Authentication foundation

The application now includes sign-up, sign-in, sign-out, an email confirmation callback, and a middleware session check for dashboard routes.

### Local configuration

1. Copy `.env.example` to `.env.local`.
2. Add the Supabase project URL and public anon/publishable key locally.
3. Set `NEXT_PUBLIC_SITE_URL` to the exact origin used by the app.
4. In Supabase Authentication URL Configuration, add the local and deployed callback URLs ending in `/auth/callback`.
5. Enable email/password authentication and configure the email confirmation template to preserve the callback URL.

The service-role key is not required by the browser and must never be placed in `NEXT_PUBLIC_*` variables or committed to GitHub.

The first company is created for the authenticated account after successful confirmation. The database trigger adds the owner membership and seeds the ten employee profiles. The app does not create a company for an unconfirmed email.
