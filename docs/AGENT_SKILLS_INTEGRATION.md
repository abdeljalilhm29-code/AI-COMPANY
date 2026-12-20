# AI-COMPANY Agent Skills Integration

Status: Initial coding-agent skill foundation proposed on an isolated feature branch.

## Purpose

This integration adds reusable instructions for AI coding agents working on AI-COMPANY. It does not yet connect skills to the deployed product's runtime AI employees.

## Included skills

- `.agents/skills/ai-company-central-brain/SKILL.md` — task decomposition, specialist coordination, review, and approval gates.
- `.agents/skills/ai-company-product-analysis/SKILL.md` — photo-led product opportunity analysis.
- `.agents/skills/ai-company-market-research/SKILL.md` — source-backed market and competitor research.
- `.agents/skills/ai-company-financial-review/SKILL.md` — transparent unit economics and scenario analysis.
- `.agents/skills/ai-company-safe-repository-changes/SKILL.md` — minimal-diff repository work and safety rules.

## Use with a supported coding agent

The Vercel Skills CLI supports project-level installation and many coding agents. From the repository root:

```bash
npx skills list
```

These repository-authored skills are stored in the standard `.agents/skills/` directory. The CLI can discover skills from this location. If you later install external skills, inspect their SKILL.md files and scripts before accepting them.

## Important distinction: coding-agent skills vs product runtime

These files guide the coding assistant that edits this repository. They do not automatically become executable skills for AI-COMPANY's ten customer-facing employees.

Runtime integration requires a separate implementation:
1. Define a server-side skill registry and loader.
2. Store approved employee-to-skill assignments and versions.
3. Load only the skill instructions needed for a task.
4. Connect tools through server-side authorization and tenant-scoped data access.
5. Persist task state, outputs, evidence, and audit events.
6. Enforce owner approval for spending, publishing, outreach, deployment, and other external side effects.

Do not claim runtime integration is complete until those components exist and are tested.

## Safety and scope

- This change is additive and must not replace existing application files.
- No package dependency, database migration, environment variable, or paid service is required for this initial skill foundation.
- No live database, external account, deployment, or customer communication is changed by these skill documents.
- Merge only after reviewing the pull request and running the repository's available checks.
