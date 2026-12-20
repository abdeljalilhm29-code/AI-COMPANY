---
name: ai-company-product-analysis
description: Analyze a product opportunity for AI-COMPANY from a product photo or description, separating verified market evidence from estimates and identifying missing inputs before making a launch recommendation.
---

# AI-COMPANY Product Opportunity Analysis

## When to use
Use when the owner uploads a product image, describes a product, or asks whether a product is worth launching in a target market.

## Required workflow
1. Identify the product from the supplied evidence. If image identification is uncertain, state the uncertainty and ask for one clarifying detail.
2. Confirm target country/city and sales channel when they materially affect the result. Do not assume a market.
3. Separate facts supplied by the owner, facts verified from current sources, estimates, and unknowns.
4. Research comparable products, competitor offers, observed selling prices, customer segments, demand signals, and market risks. Record source URLs and access dates for researched claims.
5. Request or mark unknown the landed unit cost, shipping, packaging, payment fees, delivery/return costs, advertising cost assumptions, and taxes where relevant. Do not fabricate them.
6. Calculate scenarios using explicit formulas and clearly stated assumptions. Distinguish gross margin, contribution margin, and net profit.
7. Test downside, base, and upside scenarios. Include break-even units and the variables with the greatest impact.
8. Give a recommendation: test small, investigate further, or do not launch yet. Explain evidence, uncertainty, and what would change the recommendation.

## Output
- Product identification and confidence
- Target market and channel
- Competitor and price evidence (with sources and dates)
- Customer segments and demand signals
- Cost inputs: supplied / verified / estimated / missing
- Scenario table and break-even analysis
- Risks and validation experiment
- Recommendation and confidence level

## Guardrails
- Never describe an estimate as a verified market price or guaranteed demand.
- Never invent customers, supplier quotes, sales volumes, competitor data, or citations.
- Do not commit money, contact suppliers/customers, publish ads, or change external systems.
- Ask only for missing inputs that materially change the calculation.
