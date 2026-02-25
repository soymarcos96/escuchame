# Repository Guidelines

## How To Use This Guide
- Start here for shared conventions in this monorepo.
- Use skills as the first choice for repetitive workflows.
- If a skill conflicts with this file, follow the skill instructions for that task.

## Available Skills

| Skill | Description | Path |
|-------|-------------|------|
| `escuchame-commits` | Conventional commit messages and commit workflow for this repository | [skills/escuchame-commits/SKILL.md](skills/escuchame-commits/SKILL.md) |
| `escuchame-pr` | Pull request title/body conventions and PR checklist | [skills/escuchame-pr/SKILL.md](skills/escuchame-pr/SKILL.md) |

## Auto-Invoke Skills
When performing these actions, invoke the corresponding skill first:

| Action | Skill |
|--------|-------|
| Create or review a commit | `escuchame-commits` |
| Create or review a pull request | `escuchame-pr` |

## Monorepo Notes
- `ui/`: Frontend (Next.js + React + TypeScript + Tailwind + Vitest)
- `api/`: Backend APIs
- Other components may be added over time.
