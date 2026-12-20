# AI-COMPANY — Claude Code project instructions

## Project context
AI-COMPANY is an existing application. Preserve its current architecture, features, design decisions, data model, and working flows. Do not rebuild it from scratch or replace existing files without a demonstrated need.

## Required skills
Use the relevant project skills in `.claude/skills/` for work in this repository:
- `ai-company-central-brain`: coordinate multi-specialist tasks and consolidate evidence.
- `ai-company-product-analysis`: analyze product opportunities from images or descriptions.
- `ai-company-market-research`: research competitors, prices, customers, and demand using traceable sources.
- `ai-company-financial-review`: calculate costs, margins, break-even, and scenarios transparently.
- `ai-company-safe-repository-changes`: make minimal, reviewable, safe repository changes.

Read the relevant `SKILL.md` before performing its task. For a product-image workflow, use Central Brain to coordinate product analysis, market research, and financial review, then produce one evidence-backed report. Separate verified facts, estimates, assumptions, and unknowns.

## Safety requirements
- Do not invent market prices, suppliers, customers, demand, sales, or research citations.
- Do not expose secrets, environment variables, credentials, or private customer data.
- Do not spend money, contact suppliers/customers, publish advertisements, deploy, run destructive commands, or apply database migrations without explicit owner approval.
- Do not modify production data or external systems during analysis.
- Prefer small diffs. Preserve existing files and behavior. Explain any necessary changes before making broad or breaking changes.
- Run available checks when possible and report exactly what was and was not tested.
- Never claim that repository skills are runtime employee capabilities unless the application has a tested runtime loader and authorization path.

## Working style
Explain implementation decisions in clear Arabic when communicating with the project owner. Keep code, identifiers, and technical file names in their conventional form. Ask before taking an irreversible or externally consequential action.
