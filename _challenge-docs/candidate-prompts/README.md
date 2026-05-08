# Candidate Prompts

These are the files you hand directly to candidates. Each is self-contained.

> `00-app-overview.md` contains a standalone app/stack reference — it is embedded at the top of each prompt, so candidates do not need it separately.

---

## Which file to give

| Candidate profile | File |
|---|---|
| Junior Frontend | `prompt-junior-frontend.md` |
| Mid-Level Frontend | `prompt-mid-frontend.md` |
| Senior Frontend | `prompt-senior-frontend.md` |
| Junior Backend | `prompt-junior-backend.md` |
| Mid-Level Backend | `prompt-mid-backend.md` |
| Senior Full-Stack | `prompt-senior-fullstack.md` |

## What each prompt covers

| File | Phase 1 | Phase 2 tasks | Time |
|---|---|---|---|
| Junior Frontend | Read chip + item list | Fix filter bug, fix a11y, build StatusBadge | 55 min |
| Mid-Level Frontend | Read permissions + chip + item list | Fix permission bug, fix filter, fix a11y, add sort | 55 min |
| Senior Frontend | Code review (4 files) | Sort controls OR Recommendations panel | 60 min |
| Junior Backend | Read schema + GET routes | Pagination, POST create | 55 min |
| Mid-Level Backend | Read items route + db.ts | Fix N+1, pagination, PUT update, fix 404 | 60 min |
| Senior Full-Stack | Code review (4 files) | Option A (permissions + N+1 + recommendations) or Option B (full CRUD + soft delete) | 70 min |

## Solutions and scoring

For the matching solution guides and scoring rubrics, see the parent `_challenge-docs/` folder:

- `challenge-A-bug-triage.md` — permission bug, filter bug, a11y bug (Challenges A#1–A#3)
- `challenge-B-feature-addition.md` — sort controls
- `challenge-C-component-build.md` — StatusBadge
- `challenge-D-code-review.md` — code review rubric
- `challenge-E-integration-task.md` — Recommendations panel
- `challenge-F-database.md` — all backend/database challenges
- `groupings.md` — full seniority-level breakdown and scoring guidance
