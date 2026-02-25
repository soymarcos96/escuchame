---
name: escuchame-pr
description: Create and review pull requests for this monorepo with consistent title, description, checklist, and validation notes. Use when preparing PRs, improving PR clarity, or checking PR readiness.
---

# Escuchame PR

## Objective
- Standardize PRs so reviewers can validate quickly and safely.

## PR Title
Use conventional style:
`<type>(<scope>): <short summary>`

Examples:
- `feat(ui): bootstrap frontend app with Next.js and Tailwind`
- `chore(repo): enforce public yarn registry at project level`

## PR Description Template
Use this structure:

### Context
- Why this change is needed.

### What Changed
- Main implementation points.

### Validation
- Commands executed.
- Test/typecheck/lint results.

### Risks / Notes
- Known limitations, follow-ups, or migration impact.

### Checklist
- [ ] Scope is focused and reviewable
- [ ] Relevant checks passed
- [ ] Docs/config updated if needed

## Review Readiness Rules
1. Keep PR focused; avoid unrelated changes.
2. Include screenshots for UI changes.
3. Reference linked issue/task when available.
4. Call out breaking changes explicitly.

## Suggested Workflow
1. Summarize diff from `git diff` / `git log`.
2. Draft title and body with template.
3. Validate local checks.
4. Open PR with `gh pr create` using final title/body.
