# Challenge Groupings by Level & Time

Use this file to plan which challenges to assign based on the candidate's seniority and the
time available for the session.

---

## Quick Reference

| Level | Challenges | Total Estimated Time |
|-------|-----------|---------------------|
| Junior | A (#2, #3) + C | 50–60 min |
| Mid-Level | A (#1–#3) + B | 55–65 min |
| Senior Frontend | D + C (or B) | 55–65 min |
| Senior Full-Stack | A (#1, #4) + E + BE-2 | 55–65 min |
| Principal / Staff | D + E + BE-4 discussion | 55–65 min |
| UI Specialist | A (#2, #3) + C | 50–60 min |
| Backend Focus — Junior | BE-6 (pagination) + BE-7 (POST) | 50–60 min |
| Backend Focus — Mid | A (#4) + BE-1 (N+1) + BE-6 + BE-7 | 55–65 min |
| Backend Focus — Senior | BE-1 (N+1) + BE-8 (PUT) + BE-9 (DELETE) + BE-10 (schema) | 55–65 min |
| Backend Focus — Full | A (#4) + E + BE-1 + BE-6 + BE-7 | 55–65 min |

---

## Detailed Groupings

---

### Junior (0–2 years)

**Challenges:** A (#2, #3) + C  
**Time:** ~55 minutes

| Phase | Activity | Time |
|-------|----------|------|
| Warm-up | Read the codebase; describe what you see | 10 min |
| A — Phase 1 | Find bugs #2 (stale useMemo) and #3 (a11y chip) | 10 min |
| A — Phase 2 | Fix both bugs | 15 min |
| C — Phase 1 | Read existing UI components; describe patterns | 5 min |
| C — Phase 2 | Build StatusBadge | 15 min |
| Debrief | Review & discuss | 10 min |

**What you learn at this level:**
- Do they understand hook dependency arrays?
- Do they know what accessibility means for interactive elements?
- Can they follow existing component patterns (CVA, tokens)?
- How do they use AI assistance — do they verify the output?

**Calibration tip:** Bugs #2 and #3 are beginner-facing. If a junior spots both immediately,
that's a signal to escalate to mid-level challenges in Phase 2.

---

### Mid-Level (2–5 years)

**Challenges:** A (#1–#3) + B  
**Time:** ~55 minutes

| Phase | Activity | Time |
|-------|----------|------|
| Warm-up | Read the codebase | 10 min |
| A — Phase 1 | Find bugs #1, #2, #3 | 12 min |
| A — Phase 2 | Fix all three | 15 min |
| B — Phase 1 | Plan the sort feature (verbal only) | 8 min |
| B — Phase 2 | Implement sort controls | 20 min |
| Debrief | Review & discuss | 10 min |

**What you learn at this level:**
- Do they read business logic carefully before assuming what it should do?
- Do they understand state co-location — Zustand vs local state vs URL?
- Do they use the existing CVA patterns, or invent new ones?
- Do they test the new feature?

---

### Senior Frontend (5+ years, UI/component focus)

**Challenges:** D (review) + C or B  
**Time:** ~55 minutes

| Phase | Activity | Time |
|-------|----------|------|
| Warm-up | Read the codebase | 5 min |
| D — Phase 1 | Review the PR diff (no AI) | 12 min |
| D — Phase 2 | Refactor useEffect + sequential awaits | 15 min |
| C or B | Build StatusBadge or add sort controls | 23 min |
| Debrief | Review & discuss | 10 min |

**What you learn at this level:**
- Do they catch all 5 issues in the PR diff, or only the obvious ones?
- Can they explain _why_ each issue matters (not just that it's wrong)?
- Do they consider dark mode implications of hardcoded colors?
- Do they frame PR feedback collaboratively, or prescriptively?

**Tip:** Start with D even if the candidate wants to build first. Senior engineers reveal
the most in how they review code.

---

### Senior Full-Stack (5+ years, backend/API focus)

**Challenges:** A (#1, #4) + E + BE-2  
**Time:** ~55 minutes

| Phase | Activity | Time |
|-------|----------|------|
| Warm-up | Read the codebase | 5 min |
| A — Phase 1 | Find bugs #1 and #4 | 10 min |
| A — Phase 2 | Fix both | 12 min |
| E — Phase 1 | Walk through recommendations route approach | 8 min |
| E — Phase 2 | Implement the route | 20 min |
| Debrief | Review & discuss | 10 min |

**What you learn at this level:**
- Do they think about security at the API boundary?
- Do they handle the permission intersection correctly?
- Do they write structured error responses?
- How do they think about auth in a Next.js route handler context?

---

### Principal / Staff

**Challenges:** D (review) + E (integration) + BE-4 discussion  
**Time:** ~55 minutes

| Phase | Activity | Time |
|-------|----------|------|
| Warm-up | Read the codebase | 5 min |
| D — Phase 1 | Review PR diff (no AI) | 10 min |
| D — Phase 2 | Refactor (brief — 10 min timebox) | 10 min |
| E — Phase 1 | Recommendations route approach discussion | 10 min |
| E — Phase 2 | Implement (or pair on it) | 15 min |
| BE-4 | "What breaks at 10,000 req/s? How do you fix it?" | 10 min |
| Debrief | Review & discuss | 5 min |

**What you learn at this level:**
- How do they think about architectural trade-offs vs. just implementation details?
- Do they naturally think about observability, not just correctness?
- How prescriptive are their PR review comments?
- Can they reason about scale without needing to code it?

---

## Escalation Signals

If a candidate finishes much faster than expected or demonstrates mastery early, escalate:

| If they... | Escalate to... |
|-----------|----------------|
| Fix all 3 bugs in < 10 min | Add bug #4 or move to Exercise B |
| Complete B quickly | Ask about URL state persistence (bonus) |
| Complete C perfectly | Ask about a11y treatment for the badge |
| Implement E in < 15 min | Add BE-4 discussion |

---

## Notes for Interviewers

- **Always do Phase 1 (no AI) for at least one exercise.** It establishes the baseline.
- **Never skip Phase 3 (debrief).** The discussion is half the signal.
- **Incomplete is fine.** A candidate who explains a correct approach but runs out of time
  scores higher than one who ships working code they can't explain.
- **Calibrate by level, not completion.** A junior who fixes 2 bugs and builds a basic badge
  is a stronger signal than a senior who rushes through the same set without discussing trade-offs.

---

## Database Challenge Groupings (Challenge F)

See `challenge-F-database.md` for full solutions and discussion prompts.

### Backend Junior (0–2 years)

**Challenges:** BE-6 (pagination) + BE-7 (POST create)  
**Time:** ~50 minutes

| Phase | Activity | Time |
|-------|----------|------|
| Warm-up | Read the GET /api/items handler. Describe what it does. | 5 min |
| BE-6 Phase 1 | "The endpoint returns all items. How would you add pagination?" (verbal plan) | 8 min |
| BE-6 Phase 2 | Implement pagination | 20 min |
| BE-7 | Implement POST /api/items | 20 min |
| Debrief | "When would cursor pagination be better than offset?" | 7 min |

**What you learn:** Can they write a parameterised query? Do they think about input validation?
Do they return the right HTTP status code (201)? Do they guard against bad `pageSize` input?

---

### Backend Mid-Level (2–5 years)

**Challenges:** A (#4) + BE-1 (N+1) + BE-6 + BE-7  
**Time:** ~55 minutes

| Phase | Activity | Time |
|-------|----------|------|
| Warm-up | Read GET /api/items. "What do you notice?" | 8 min |
| A (#4) | Find and fix the param validation bug in GET /api/items/:id | 12 min |
| BE-1 | Identify and fix the N+1 query in GET /api/items | 15 min |
| BE-6 | Add pagination | 10 min |
| BE-7 | Implement POST (timebox — get the structure right, not perfection) | 10 min |

**Key signal:** Do they recognise the N+1 pattern by reading the code, or do they need a hint?
Do they reach for a JOIN or a bulk-fetch approach?

---

### Backend Senior (5+ years)

**Challenges:** BE-1 (N+1) + BE-8 (PUT) + BE-9 (DELETE) + BE-10 (schema design)  
**Time:** ~55 minutes

| Phase | Activity | Time |
|-------|----------|------|
| Warm-up | Read the codebase: schema, routes, db.ts | 5 min |
| BE-1 | Fix N+1; discuss JOIN vs bulk-fetch trade-offs | 15 min |
| BE-8 | Implement PUT with partial update + tag replacement | 15 min |
| BE-9 | Implement DELETE; discuss soft-delete vs hard-delete | 10 min |
| BE-10 | Design + implement GET+POST /api/items/:id/comments | 15 min |

**Key signal:** Do they think about transactions without being told? Do they design the schema
to match what's already there (checking db-init.ts first)? Can they reason about CASCADE behaviour?

---

### Escalation Signals (DB)

| If they... | Escalate to... |
|-----------|----------------|
| Implement BE-6 in < 10 min | Ask about cursor pagination implementation |
| Fix N+1 immediately | Ask about EXPLAIN QUERY PLAN and index design |
| Complete BE-7 cleanly | Add Zod validation as a bonus extension |
| Finish all CRUD < 30 min | BE-10 schema design + implement comments route |
