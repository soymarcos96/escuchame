---
name: escuchame-commits
description: Create and review git commits for this monorepo using Conventional Commits. Use when preparing commit messages, splitting changes into logical commits, or validating commit scope/type before commit.
---

# Escuchame Commits

## Objective
- Produce clear, traceable commits that are easy to review and release.

## Commit Format
Use:
`<type>(<scope>): <short summary>`

Examples:
- `feat(ui): add initial Next.js + Tailwind setup`
- `fix(api): handle null user id in auth middleware`
- `chore(repo): add local yarn registry defaults`

## Allowed Types
- `feat`: new functionality
- `fix`: bug fix
- `docs`: documentation only
- `refactor`: internal code change without behavior change
- `test`: tests added/updated
- `chore`: tooling, config, maintenance
- `perf`: performance improvements
- `style`: formatting only

## Scope Rules
- Use the smallest meaningful scope: `ui`, `api`, `repo`, or component name.
- If changes span multiple components, split into separate commits when possible.

## Quality Checklist Before Commit
1. Confirm only intended files are included.
2. Ensure tests/typechecks relevant to changed component pass.
3. Keep summary imperative and under ~72 chars.
4. Add body only when additional context is needed.

## Suggested Workflow
1. Inspect changes with `git status` and `git diff`.
2. Group files by concern.
3. Commit each group with one conventional message.
4. Re-check history readability with `git log --oneline -n 10`.
