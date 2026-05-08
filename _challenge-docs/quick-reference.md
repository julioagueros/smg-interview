# Quick Reference

---

## Frontend Challenges

| # | Challenge | Difficulty | Time | What it tests | Challenge Doc | Key Files |
|---|---|---|---|---|---|---|
| A | Bug Triage | Junior → Senior | 25–35 min | Find and fix 4 planted bugs: permission logic, stale React memo, keyboard a11y, missing API 404 | `challenge-A-bug-triage.md` | `lib/permissions.ts` · `components/features/item-list/item-list.tsx` · `components/ui/chip/chip.tsx` · `app/api/items/[id]/route.ts` |
| B | Sort Controls | Mid–Senior | 25–30 min | Wire Zustand sort state into the filter bar using existing Chip and CVA patterns | `challenge-B-feature-addition.md` | `components/features/filter-bar/filter-bar.tsx` · `store/items-store.ts` · `lib/types.ts` |
| C | StatusBadge Component | Junior–Mid | 15–20 min | Build a reusable pill badge from scratch following CVA and CSS variable token conventions | `challenge-C-component-build.md` | `components/ui/chip/chip.tsx` · `components/ui/card/card.tsx` · `styles/theme-vars.css` |
| D | Code Review | Senior | 20–25 min | Review a PR diff with 5 bugs and design issues across hooks, state, and accessibility | `challenge-D-code-review.md` | `lib/permissions.ts` · `components/ui/chip/chip.tsx` · `components/features/item-list/item-list.tsx` · `store/items-store.ts` |
| E | Recommendations Panel | Senior | 25–30 min | Build a `useRecommendations` hook and a three-state UI panel wired to a live endpoint | `challenge-E-integration-task.md` | `app/api/recommendations/route.ts` · `lib/mock-recommendation-service.ts` · `app/page.tsx` |

---

## Backend / Database Challenges

All documented in `challenge-F-database.md`.

| # | Challenge | Difficulty | Time | What it tests | Key Files |
|---|---|---|---|---|---|
| BE-1 | N+1 Query Fix | Mid–Senior | 15 min | Replace a per-item tag fetch loop with a single bulk query using `getTagsForItems` | `app/api/items/route.ts` · `lib/db.ts` |
| BE-2 | API Param Validation | Mid | 10 min | Fix `GET /api/items/:id` to return 404 instead of throwing a 500 | `app/api/items/[id]/route.ts` |
| BE-6 | Pagination | Junior–Mid | 20 min | Add `page`/`pageSize` params with validation and a filter-aware `total` count | `app/api/items/route.ts` |
| BE-7 | POST Create | Junior–Mid | 20 min | Implement item creation with input validation and a transactional insert across two tables | `app/api/items/route.ts` · `lib/db-init.ts` |
| BE-8 | PUT Update | Mid | 15 min | Implement partial update with atomic tag replacement in a single transaction | `app/api/items/[id]/route.ts` |
| BE-9 | DELETE / Soft Delete | Mid–Senior | 15 min | Add `deleted_at` column and exclude soft-deleted rows from all read endpoints | `app/api/items/[id]/route.ts` · `lib/db-init.ts` |
| BE-10 | Schema Design | Senior | 15 min | Design and implement a GET/POST comments route against the existing `comments` table | `app/api/items/[id]/route.ts` · `lib/db-init.ts` |

---

## Intentional Bugs (planted in codebase)

| # | Bug | File | Symptom | Fix |
|---|---|---|---|---|
| 1 | `indexOf > 0` off-by-one | `lib/permissions.ts` | Items from a user's first permitted source never appear | Change `> 0` to `>= 0` or use `.includes()` |
| 2 | Stale `useMemo` deps | `components/features/item-list/item-list.tsx` | Status/priority filter chips have no effect on the list | Add `filters.status`, `filters.priority`, `filters.search` to dep array — or use `useItemsStore(selectFilteredItems)` |
| 3 | Missing keyboard a11y | `components/ui/chip/chip.tsx` | Chip cannot be focused or activated by keyboard | Add `role="button"`, `tabIndex={0}`, `onKeyDown` handler — or use native `<button>` |
| 4 | 500 instead of 404 | `app/api/items/[id]/route.ts` | `GET /api/items/nonexistent` throws instead of returning 404 | Return `NextResponse.json({ error: 'Item not found' }, { status: 404 })` |
| 5 (BE-1) | N+1 tag query | `app/api/items/route.ts` | One SQL query per item when fetching tags in a list | Replace loop with `getTagsForItems(itemIds)` from `lib/db.ts` |

---

## Failing Tests (intentional — should pass after bugs are fixed)

| File | Test Name | Fixed by |
|---|---|---|
| `components/ui/chip/chip.test.tsx` | "can be activated with the keyboard (Enter key)" | Bug #3 — a11y fix |
| `components/ui/chip/chip.test.tsx` | "can be activated with the keyboard (Space key)" | Bug #3 — a11y fix |
| `components/features/item-list/item-list.test.tsx` | "filters items by status when filter changes" | Bug #2 — stale memo fix |

---

## Candidate Prompts (hand directly to candidates)

| Level | File |
|---|---|
| Junior Frontend | `candidate-prompts/prompt-junior-frontend.md` |
| Mid-Level Frontend | `candidate-prompts/prompt-mid-frontend.md` |
| Senior Frontend | `candidate-prompts/prompt-senior-frontend.md` |
| Junior Backend | `candidate-prompts/prompt-junior-backend.md` |
| Mid-Level Backend | `candidate-prompts/prompt-mid-backend.md` |
| Senior Full-Stack | `candidate-prompts/prompt-senior-fullstack.md` |

---

## Recommended Challenge Combinations by Level

| Level | Challenges | Time |
|---|---|---|
| Junior Frontend | A (#2, #3) + C | ~55 min |
| Mid-Level Frontend | A (#1–#3) + B | ~55 min |
| Senior Frontend | D + C or B | ~55 min |
| Senior Full-Stack | A (#1, #4) + E + BE-2 | ~55 min |
| Junior Backend | BE-6 + BE-7 | ~50 min |
| Mid-Level Backend | BE-1 + BE-2 + BE-6 + BE-7 | ~55 min |
| Senior Backend | BE-1 + BE-8 + BE-9 + BE-10 | ~55 min |

Full breakdown with time splits per phase: `groupings.md`

---

## Supporting Docs

| Doc | Purpose |
|---|---|
| `interviewer-guide.md` | How to run a session — screen share setup, Phase 2 observation guide, AI trap moments, common scenarios |
| `scoring-rubric.md` | 0–3 behavioral anchors per category, per-level scorecards, hire thresholds, calibration examples |
| `groupings.md` | Detailed challenge combinations with per-phase time splits and escalation signals |
| `validation-checklist.md` | Owner's checklist for validating the full repo (~3.5–4.5 hrs) |
| `README.md` (repo root) | What candidates receive — quick start, stack overview, project layout |
| `PREREQUISITES.md` (repo root) | Platform-specific build tool requirements for `better-sqlite3` |
