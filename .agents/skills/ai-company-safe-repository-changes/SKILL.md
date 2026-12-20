---
name: ai-company-safe-repository-changes
description: Make minimal, reviewable changes to the AI-COMPANY repository while preserving existing architecture, approved product decisions, and user data.
---

# AI-COMPANY Safe Repository Changes

## When to use
Use before changing code, configuration, database migrations, dependencies, or documentation in this repository.

## Required procedure
1. Inspect the current branch, working tree, relevant files, package scripts, and existing architecture before editing.
2. Read the relevant product specification and database/security documentation.
3. Create an isolated feature branch. Never work directly on main unless the owner explicitly requests it.
4. Prefer additive, minimal-diff changes. Do not rewrite unrelated files or replace existing features.
5. Do not add dependencies unless necessary; explain their purpose, version, maintenance, and runtime impact.
6. Never expose secrets, environment values, service-role keys, or credentials.
7. Never run migrations against a live database, deploy, enable paid services, or trigger external side effects without explicit owner approval.
8. Run available lint, type-check, build, and focused tests when the environment supports them. Report commands and actual outcomes; do not claim tests passed if they were not run.
9. Summarize changed files, behavior, risks, test results, and rollback approach.
10. Open a pull request for review. Do not merge without explicit approval.

## AI-COMPANY-specific constraints
Preserve the approved dark visual identity, medium-density layout, employee-card presentation, bilingual Arabic/English interface, RTL/LTR behavior, ten specialist roles, Central Brain, and Product Lab. Do not change the product scope or database model incidentally.
