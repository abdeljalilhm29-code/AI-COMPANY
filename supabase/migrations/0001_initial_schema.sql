-- AI-COMPANY initial durable data layer
-- Apply only to a new Supabase project after reviewing the schema.
-- No secrets or project credentials belong in this file.

create extension if not exists pgcrypto;

create table if not exists public.companies (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) between 1 and 160),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  owner_user_id uuid not null references auth.users(id) on delete restrict,
  default_locale text not null default 'ar' check (default_locale in ('ar','en')),
  timezone text not null default 'Africa/Algiers',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.company_members (
  company_id uuid not null references public.companies(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'member' check (role in ('owner','admin','member')),
  created_at timestamptz not null default now(),
  primary key (company_id, user_id)
);

create or replace function public.is_company_member(target_company uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.company_members m
    where m.company_id = target_company and m.user_id = auth.uid()
  );
$$;

create or replace function public.is_company_admin(target_company uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.company_members m
    where m.company_id = target_company
      and m.user_id = auth.uid()
      and m.role in ('owner','admin')
  );
$$;

create or replace function public.add_company_owner()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.company_members(company_id, user_id, role)
  values (new.id, new.owner_user_id, 'owner');
  return new;
end;
$$;

drop trigger if exists companies_add_owner on public.companies;
create trigger companies_add_owner
after insert on public.companies
for each row execute function public.add_company_owner();

create table if not exists public.employees (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  employee_key text not null,
  display_name_ar text not null,
  display_name_en text not null,
  role_title_ar text not null,
  role_title_en text not null,
  instructions text not null default '',
  is_enabled boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (company_id, employee_key),
  unique (company_id, id)
);


create or replace function public.seed_company_employees()
returns trigger
language plpgsql
security definer
set search_path = ''
as $
begin
  insert into public.employees (
    company_id, employee_key, display_name_ar, display_name_en,
    role_title_ar, role_title_en
  ) values
    (new.id, 'market_analyst', 'محلل السوق', 'Market Analyst', 'محلل السوق', 'Market research'),
    (new.id, 'marketing_manager', 'مدير التسويق', 'Marketing Manager', 'مدير التسويق', 'Marketing strategy'),
    (new.id, 'ad_concept_specialist', 'خبير أفكار الإعلانات', 'Ad Concept Specialist', 'خبير أفكار الإعلانات', 'Creative concepts'),
    (new.id, 'marketer', 'المسوّق', 'Marketer', 'المسوّق', 'Content and copywriting'),
    (new.id, 'ad_implementation', 'مختص تنفيذ الإعلانات', 'Ad Implementation Specialist', 'مختص تنفيذ الإعلانات', 'Campaign implementation'),
    (new.id, 'advertiser', 'المعلن', 'Advertiser', 'المعلن', 'Campaign operations'),
    (new.id, 'accountant', 'المحاسب', 'Accountant', 'المحاسب', 'Finance and accounting'),
    (new.id, 'sales_representative', 'مندوب المبيعات', 'Sales Representative', 'مندوب المبيعات', 'Sales'),
    (new.id, 'customer_support', 'خدمة العملاء', 'Customer Support', 'خدمة العملاء', 'Customer support'),
    (new.id, 'data_analyst', 'محلل البيانات', 'Data Analyst', 'محلل البيانات', 'Data analysis');
  return new;
end;
$;

drop trigger if exists companies_seed_employees on public.companies;
create trigger companies_seed_employees
after insert on public.companies
for each row execute function public.seed_company_employees();

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  title text not null check (length(trim(title)) between 1 and 240),
  description text not null default '',
  status text not null default 'queued'
    check (status in ('queued','ready','in_progress','blocked','review','completed','failed','cancelled')),
  priority text not null default 'normal' check (priority in ('low','normal','high','urgent')),
  assigned_employee_id uuid,
  created_by uuid references auth.users(id) on delete set null,
  due_at timestamptz,
  started_at timestamptz,
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (company_id, id),
  foreign key (company_id, assigned_employee_id)
    references public.employees(company_id, id) on delete restrict
);

create table if not exists public.task_dependencies (
  company_id uuid not null references public.companies(id) on delete cascade,
  task_id uuid not null,
  depends_on_task_id uuid not null,
  created_at timestamptz not null default now(),
  primary key (company_id, task_id, depends_on_task_id),
  check (task_id <> depends_on_task_id),
  foreign key (company_id, task_id) references public.tasks(company_id, id) on delete cascade,
  foreign key (company_id, depends_on_task_id) references public.tasks(company_id, id) on delete cascade
);

create table if not exists public.task_artifacts (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  task_id uuid not null,
  created_by_employee_id uuid,
  artifact_type text not null check (artifact_type in ('text','report','file','source','structured_data')),
  title text not null,
  content jsonb not null default '{}'::jsonb,
  storage_path text,
  created_at timestamptz not null default now(),
  foreign key (company_id, task_id) references public.tasks(company_id, id) on delete cascade,
  foreign key (company_id, created_by_employee_id)
    references public.employees(company_id, id) on delete set null
);

create table if not exists public.decisions (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  title text not null,
  summary text not null,
  status text not null default 'proposed' check (status in ('proposed','approved','rejected','superseded')),
  decided_by uuid references auth.users(id) on delete set null,
  related_task_id uuid,
  evidence jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  decided_at timestamptz,
  foreign key (company_id, related_task_id) references public.tasks(company_id, id) on delete restrict
);

create table if not exists public.company_memory (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  memory_type text not null check (memory_type in ('fact','preference','decision','procedure','context')),
  title text not null,
  body text not null,
  source_task_id uuid,
  confidence numeric(4,3) check (confidence between 0 and 1),
  is_active boolean not null default true,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (company_id, source_task_id) references public.tasks(company_id, id) on delete set null
);

create table if not exists public.audit_events (
  id bigint generated always as identity primary key,
  company_id uuid not null references public.companies(id) on delete cascade,
  actor_user_id uuid references auth.users(id) on delete set null,
  actor_employee_id uuid,
  event_type text not null,
  entity_type text not null,
  entity_id text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  foreign key (company_id, actor_employee_id)
    references public.employees(company_id, id) on delete set null
);

create table if not exists public.product_analyses (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  created_by uuid references auth.users(id) on delete set null,
  product_name text,
  image_storage_path text,
  target_market text,
  currency_code text not null default 'DZD',
  input_data jsonb not null default '{}'::jsonb,
  status text not null default 'draft'
    check (status in ('draft','queued','running','blocked','completed','failed','cancelled')),
  conclusion text check (conclusion in ('promising','not_promising','insufficient_evidence')),
  confidence numeric(4,3) check (confidence between 0 and 1),
  report jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (company_id, id)
);

create index if not exists tasks_company_status_idx on public.tasks(company_id, status, created_at desc);
create index if not exists tasks_assignee_idx on public.tasks(company_id, assigned_employee_id, status);
create index if not exists artifacts_task_idx on public.task_artifacts(company_id, task_id, created_at);
create index if not exists memory_company_active_idx on public.company_memory(company_id, is_active, created_at desc);
create index if not exists audit_company_created_idx on public.audit_events(company_id, created_at desc);
create index if not exists product_analyses_company_created_idx on public.product_analyses(company_id, created_at desc);

alter table public.companies enable row level security;
alter table public.company_members enable row level security;
alter table public.employees enable row level security;
alter table public.tasks enable row level security;
alter table public.task_dependencies enable row level security;
alter table public.task_artifacts enable row level security;
alter table public.decisions enable row level security;
alter table public.company_memory enable row level security;
alter table public.audit_events enable row level security;
alter table public.product_analyses enable row level security;

drop policy if exists companies_select_member on public.companies;
create policy companies_select_member on public.companies
for select to authenticated using (public.is_company_member(id));
drop policy if exists companies_insert_owner on public.companies;
create policy companies_insert_owner on public.companies
for insert to authenticated with check (owner_user_id = auth.uid());
drop policy if exists companies_update_admin on public.companies;
create policy companies_update_admin on public.companies
for update to authenticated using (public.is_company_admin(id)) with check (public.is_company_admin(id));

drop policy if exists members_select_company on public.company_members;
create policy members_select_company on public.company_members
for select to authenticated using (public.is_company_member(company_id));
drop policy if exists members_manage_admin on public.company_members;
create policy members_manage_admin on public.company_members
for all to authenticated
using (public.is_company_admin(company_id))
with check (public.is_company_admin(company_id));

drop policy if exists employees_company_access on public.employees;
create policy employees_company_access on public.employees
for all to authenticated using (public.is_company_member(company_id))
with check (public.is_company_admin(company_id));

drop policy if exists tasks_company_access on public.tasks;
create policy tasks_company_access on public.tasks
for all to authenticated using (public.is_company_member(company_id))
with check (public.is_company_member(company_id));

drop policy if exists dependencies_company_access on public.task_dependencies;
create policy dependencies_company_access on public.task_dependencies
for all to authenticated using (public.is_company_member(company_id))
with check (public.is_company_member(company_id));

drop policy if exists artifacts_company_access on public.task_artifacts;
create policy artifacts_company_access on public.task_artifacts
for all to authenticated using (public.is_company_member(company_id))
with check (public.is_company_member(company_id));

drop policy if exists decisions_company_access on public.decisions;
create policy decisions_company_access on public.decisions
for all to authenticated using (public.is_company_member(company_id))
with check (public.is_company_member(company_id));

drop policy if exists memory_company_access on public.company_memory;
create policy memory_company_access on public.company_memory
for all to authenticated using (public.is_company_member(company_id))
with check (public.is_company_member(company_id));

drop policy if exists audit_company_read on public.audit_events;
create policy audit_company_read on public.audit_events
for select to authenticated using (public.is_company_member(company_id));
drop policy if exists audit_company_insert on public.audit_events;
create policy audit_company_insert on public.audit_events
for insert to authenticated with check (public.is_company_member(company_id));

drop policy if exists product_analyses_company_access on public.product_analyses;
create policy product_analyses_company_access on public.product_analyses
for all to authenticated using (public.is_company_member(company_id))
with check (public.is_company_member(company_id));

-- Storage bucket and object policies are intentionally deferred to a separate
-- reviewed migration. Files must not be uploaded until tenant path policies exist.
