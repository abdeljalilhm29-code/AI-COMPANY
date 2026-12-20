# AI-COMPANY — Product Specification
Version: 1.0
Status: Approved design direction; implementation starts with the web foundation.

## 1. Product vision
AI-COMPANY is a multi-tenant SaaS workspace for businesses. A central AI executive coordinates ten specialist AI employees, manages tasks and workflows, reviews outputs, and preserves company knowledge and decisions in persistent storage.

Initial market: Algeria, with a bilingual Arabic/English interface and a path to international expansion.
Business model: monthly company subscriptions. Prices and payment provider remain undecided until local feasibility is verified.

## 2. Approved design decisions
- Visual identity: premium dark theme.
- Interface density: medium-sized panels and cards.
- Employee directory: individual employee cards.
- Languages: Arabic and English, with RTL for Arabic and LTR for English.
- Employee appearance: distinct professional digital characters.
- Central Brain: dedicated full workspace, reachable from the global navigation.
- Public landing page: professional product website before sign-in.
- Responsive support: desktop, tablet, and Android mobile.

### Design tokens
- App background: #0B1220
- Card background: #131F32
- Elevated surface: #1B2A40
- Primary: #3978E8
- Secondary: #8B7CF6
- Main text: #F5F7FB
- Muted text: #A6B2C4
- Success: #22C58B
- Warning: #F2B84B
- Danger: #EF5B65

## 3. Information architecture
Public:
1. Home / product landing
2. Features
3. AI employees
4. How it works
5. Plans (display only after pricing is approved)
6. Sign in
7. Create account

Authenticated company workspace:
1. Dashboard
2. Central Brain
3. AI Employees
4. Workflows
5. Tasks
6. Files & Company Memory
7. Marketing & Ads
8. Customers & Sales
9. Accounting
10. Analytics
11. Subscriptions & Invoices
12. Company Settings

## 4. Ten AI employees
1. Market Analyst — market research, competitor analysis, opportunities, and evidence-backed reports.
2. Marketing Manager — marketing strategy, objectives, positioning, and campaign plans.
3. Ad Model / Ad Concept Specialist — creative angles, concepts, hooks, and test ideas.
4. Marketer — ad copy, content, messaging, and creative briefs.
5. Ad Implementation Specialist — technical campaign setup plans, tracking requirements, and implementation checks.
6. Advertiser — campaign operations, monitoring, and optimization after authorization and integration.
7. Accountant — financial records, reconciliations, invoices, and management reports; not a substitute for a licensed professional.
8. Sales Representative — lead qualification, pipeline updates, follow-up plans, and sales summaries.
9. Customer Support — customer questions, support cases, and response drafts.
10. Data Analyst — KPI definitions, data quality, performance analysis, and recommendations.

Each employee has a bilingual profile, role instructions, permissions, assigned tasks, conversation history, deliverables, and performance history. The Central Brain assigns and reviews work.

## 5. Central Brain responsibilities
- Understand the user's request and clarify material gaps.
- Retrieve relevant company profile, files, prior decisions, and task context.
- Decompose work into tasks and select suitable employees.
- Assign dependencies, priority, deadlines, and expected deliverables.
- Track task states and collect employee outputs.
- Review completeness, consistency, and evidence.
- Request corrections where needed.
- Present a consolidated result and request owner approval when required.
- Persist approved decisions, outputs, and audit events.

The system must distinguish proposals, drafts, approved decisions, and executed external actions. Conversation history alone is not durable memory.

## 6. Workflow example
Market research → marketing strategy → ad concepts → copywriting → technical setup → owner approval → campaign operation → sales follow-up → customer support → financial reporting → analytics and improvement.

Workflows must support branching, dependencies, retries, cancellation, and human approval gates.

## 7. Page requirements
### Dashboard
Company greeting, employee overview, task counts, workflow activity, recent reports, decision feed, alerts, and quick actions. Metrics must be based on real records; demo data must be visibly labelled.

### Central Brain
Conversation and command area, company context panel, employee assignment panel, task execution timeline, deliverables, approval queue, and decision history.

### Employees
Searchable card grid, filters by department and status, employee profile pages, task history, outputs, instructions, and access controls.

### Workflows
Visual workflow builder and run history, with stages, dependencies, statuses, approval gates, and failure details.

### Tasks
List/board views, filters, assignee, priority, due date, status, attachments, comments, and audit trail.

### Files & Memory
Folders, uploads, reports, indexed company knowledge, memory entries, sources, access rules, and decision archive.

### Marketing & Ads
Products, marketing plans, creative concepts, ad copy, campaign drafts, budgets, tracking requirements, and performance. Publishing or spending requires explicit owner approval and a verified integration.

### Customers & Sales
Customer records, contacts, lead pipeline, opportunities, activities, follow-ups, and sales reporting. External outreach requires authorization.

### Accounting
Revenue, expenses, invoices, payment records, profit/loss views, exports, and clear separation of actual figures from forecasts.

### Analytics
Employee productivity, task completion, workflow duration, marketing performance, sales funnel, support quality, and financial indicators.

### Subscriptions
Plan, usage limits, invoices, payment history, upgrade/cancel controls, and usage metering. Do not assume a payment provider is available until tested.

### Company Settings
Company profile, members, roles, language, timezone, security, AI provider configuration, integrations, and audit history.

## 8. Roles and tenancy
Initial roles:
- Company Owner: billing, company-wide settings, approvals, and all company data.
- Company Admin: operational administration within granted permissions.
- Member: access only to assigned and permitted areas.

Every tenant-owned record must be scoped to a company. Database row-level security must prevent cross-company access. File storage paths and signed URLs must also enforce tenant membership.

## 9. Data model (initial)
users, companies, company_members, employees, employee_instructions, tasks, task_assignments, workflows, workflow_steps, conversations, messages, company_memory, decisions, files, reports, customers, sales, campaigns, financial_records, subscriptions, usage_records, audit_logs.

All entities require stable IDs, timestamps, ownership, and appropriate company scope. Sensitive actions require audit events.

## 10. Technical architecture
- Web: Next.js App Router + TypeScript.
- Styling: custom CSS design tokens and responsive components.
- Backend: Supabase Auth, PostgreSQL, Storage, and Row Level Security after configuration.
- AI: provider abstraction so the model provider can be changed without rewriting business logic.
- Workflow orchestration: persisted task and workflow state; do not rely on in-memory chat state.
- Billing: provider selection deferred pending Algeria support, compliance, and cost validation.
- Deployment: not authorized yet; no deployment or paid service activation without explicit approval.

## 11. Security and approval rules
- Never expose API keys, service-role keys, passwords, or secrets in source control or browser code.
- No cross-tenant data access.
- No ad publication, spending, customer messaging, financial transfer, or other external side effect without explicit approval and verified integration.
- Validate inputs and enforce server-side authorization.
- Record security-sensitive changes in audit logs.
- Do not claim an integration works until it has been connected and tested.

## 12. Delivery phases
1. Product specification and design system.
2. Public landing and responsive workspace shell.
3. Dashboard and page navigation.
4. Authentication, company tenancy, and database policies.
5. Central Brain, durable memory, and task orchestration.
6. Ten employee profiles and execution capabilities.
7. Workflows, files, and reports.
8. Marketing, sales, support, accounting, and analytics.
9. Subscription and billing integration.
10. Security, responsive, functional, and end-to-end testing.

## 13. Definition of done
A page is not complete merely because it renders. Acceptance requires working navigation, correct language direction, responsive behavior, real persisted data where applicable, server-enforced permissions, useful empty/error/loading states, and tests. Demo content must be clearly identified.

## 14. Product-to-business intelligence (approved core capability)
The owner can upload a product photo and ask AI-COMPANY to evaluate whether launching that product is commercially attractive. This is a first-class workflow, not a decorative image-upload feature.

### Input
- Product image upload from desktop or Android.
- Optional product name, category, purchase cost, supplier quote, shipping/packaging cost, target country/city, and intended selling channel.
- The system must clearly mark unknown inputs and ask only for information that materially affects the estimate.

### Coordinated employee workflow
1. Market Analyst identifies the product, comparable offers, local competitors, observed market prices, demand signals, customer segments, and available evidence.
2. Data Analyst checks source quality, date, coverage, and uncertainty; separates observed facts from estimates.
3. Marketing Manager defines positioning, target segments, offer, and go-to-market strategy.
4. Ad Concept Specialist develops differentiated creative angles and test hypotheses.
5. Marketer prepares product messaging, ad copy, and content briefs.
6. Ad Implementation Specialist prepares campaign structure, tracking, and measurement requirements.
7. Advertiser estimates and later monitors campaign performance; no campaign is published and no money is spent without owner approval and a verified integration.
8. Sales Representative estimates sales funnel assumptions and prepares a sales approach.
9. Customer Support prepares likely FAQs, objections, and support requirements.
10. Accountant builds a transparent unit-economics model and separates actual costs from assumptions.
11. Central Brain coordinates dependencies, shares relevant outputs between employees, checks contradictions, requests corrections, and consolidates one decision report.

### Required market and financial report
- Product identification and confidence level.
- Comparable market listings and source links, with observed price, currency, location, and date where available.
- Competitor map, positioning, strengths, weaknesses, and differentiation opportunities.
- Customer segments, use cases, purchase motivations, objections, and demand evidence.
- Cost breakdown: purchase, inbound shipping, packaging, fulfillment/delivery, payment fees, advertising, returns, and other applicable costs.
- Recommended price range and explicit pricing assumptions.
- Unit economics: gross margin, contribution margin, break-even point, and estimated net profit under conservative/base/optimistic scenarios.
- Customer acquisition cost assumptions, conversion assumptions, sales volume scenarios, and sensitivity analysis.
- Risks, missing data, validation plan, and a low-cost test recommendation.
- Final recommendation: promising, not promising, or insufficient evidence; include confidence and reasons.

### Decision integrity
- Never guarantee that a product will be profitable.
- Never label a product definitively profitable from an image alone.
- Distinguish verified observations, third-party estimates, user-provided inputs, and model assumptions.
- Cite source links and timestamps for market claims; disclose unavailable or stale sources.
- Show formulas and allow the owner to edit assumptions.
- If purchase cost, shipping, ad cost, or other key inputs are missing, show scenario ranges rather than fabricated exact profit.
- Do not invent customers, competitor prices, sales volumes, or market demand.
- The owner makes the final go/no-go decision.

### 100% coordinated company operation
All ten employees must operate through shared company-scoped task, context, and deliverable records coordinated by the Central Brain. The system must support task dependencies, shared evidence, handoffs, status updates, review and correction loops, and a consolidated final report. "100% connected" is an acceptance target to be proven by integration and end-to-end tests, not a marketing claim. Every task must have an owner, status, input references, output, and audit trail. Employees must not silently skip failed or blocked dependencies.

### Product Lab page
Add a dedicated Product Lab workspace with image upload, product details, analysis progress, source-backed market report, profitability scenarios, employee contributions, risks, and owner decision controls. Before AI and market-data providers are connected, the interface must clearly label itself as a preview and must not generate fake live results.
