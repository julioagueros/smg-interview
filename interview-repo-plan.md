# Frontend/Full-Stack Developer Interview Repo — Plan

**Format:** 60-minute live-coding session in three phases
- ~15 min Warm-Up & Baseline (constrained AI — proves fundamentals without relying on tools)
- ~30 min Build with AI (all tools enabled — tests judgment, prompting, iteration)
- ~15 min Review & Discuss (communication, self-awareness, trade-off reasoning)

**Goal:** Surface how well a candidate would function on _this_ codebase — not whether they can
solve algorithm puzzles. The repo mirrors the real stack and real patterns so results are signal,
not noise.

---

## Stack

- **Next.js 15** — App Router, `'use client'` / `'use server'` separation
- **TypeScript** — strict mode throughout
- **Tailwind CSS** — with CSS custom properties (two-layer token system)
- **class-variance-authority (CVA)** — component variant system
- **Zustand** — global client state (items filter state, UI preferences)
- **React Context** — auth/user context, theme context
- **@testing-library/react + Jest** — unit and integration tests
- **API Routes** — Next.js Route Handlers (no external DB; mock data layer)

---

## Exercise Design Principles

Every exercise in this plan is designed against the following criteria. Any exercise that fails
one of these checks should be revised or cut.

**What every exercise must do:**

| Criterion | How this plan satisfies it |
|---|---|
| Uses a realistic, pre-built codebase | The repo mirrors a real stack: Next.js App Router, CVA, CSS custom properties, permission intersection pattern, Zustand, React Context, `@testing-library/react` |
| Tests problem-solving process, not trivia | Exercises ask "how would you approach this" and "walk me through your reasoning" — not "what does `useCallback` return" |
| Allows AI tools (and observes _how_ they are used) | Phase 2 is fully open. Interviewers score AI usage quality: does the candidate describe the problem clearly, verify the output, catch errors? |
| Has multiple valid approaches | Stated explicitly per exercise below. There is no single right implementation — judgment about which approach fits the codebase is the signal |
| Fits within the interview timebox | Every exercise is sized for 25–30 min of active work; none requires a complete, polished implementation to be evaluable |
| Evaluates communication alongside code | Phase 3 discussion is required regardless of what was built. An incomplete but well-reasoned implementation outscores a complete but unexplained one |

**What this plan explicitly avoids:**
- Whiteboard algorithm puzzles or Big-O questions
- Framework API memorization ("name the React lifecycle methods")
- Gotcha questions with one correct answer
- Take-home work requiring more than 60 minutes
- Grading on whether code compiles

---

## Repo Shape

```
interview-repo/
  app/
    layout.tsx                      ← Root layout — AuthProvider + ThemeProvider + Zustand hydration
    page.tsx                        ← Dashboard — fully functional, no intentional bugs here
    not-found.tsx
    globals.css
    api/
      items/
        route.ts                    ← GET /api/items — works; applies mock permission filter
        [id]/
          route.ts                  ← GET /api/items/:id — BUG: no param validation (Challenge A #4)
      users/
        route.ts                    ← GET /api/users — returns mock user list
      recommendations/
        route.ts                    ← STUB: returns [] (Challenge E)
  components/
    ui/
      chip/
        chip.tsx                    ← BUG: missing role/onKeyDown (a11y, Challenge A #3)
        chip.test.tsx
      card/
        card.tsx
        card.test.tsx
      input/
        input.tsx
        input.test.tsx
    features/
      item-list/
        item-list.tsx               ← BUG: useMemo missing dep (stale filter, Challenge A #2)
        item-list.test.tsx
      filter-bar/
        filter-bar.tsx              ← TODO: sort controls (Challenge B)
        filter-bar.test.tsx
      header/
        header.tsx
  context/
    auth-context.tsx                ← Provides current user + permissions
    theme-context.tsx               ← Light/dark theme toggle
  lib/
    permissions.ts                  ← BUG: indexOf > 0 vs >= 0 (Challenge A #1)
    mock-data.ts                    ← 25 items, 5 source IDs, 3 statuses
    types.ts                        ← Canonical TypeScript interfaces
    utils.ts                        ← cn() helper, formatDate
    mock-recommendation-service.ts  ← Mock external service (Challenge E)
  store/
    items-store.ts                  ← Zustand: filter state, sort state
    ui-store.ts                     ← Zustand: theme, sidebar
  styles/
    theme-vars.css                  ← Two-layer token system (base scale + semantic)
  _challenge-docs/                  ← REMOVE BEFORE GIVING TO CANDIDATE (or keep on a separate git branch)
    README.md
    challenge-A-bug-triage.md
    challenge-B-feature-addition.md
    challenge-C-component-build.md
    challenge-D-code-review.md
    challenge-E-integration-task.md
    groupings.md
  README.md                         ← Setup instructions (npm install + npm run dev)
  package.json
  tsconfig.json
  next.config.ts
  tailwind.config.ts
  jest.config.ts
  jest.setup.ts
```

### Note on `_challenge-docs/`

Option A (simplest): delete the folder before cloning to the candidate machine.  
Option B: add it to `.gitignore` and keep it only on the interviewer's local copy — candidates who clone the public repo never see it.  
Option C: maintain a `main` branch (candidate-facing, no docs) and an `interviewer` branch (full docs).

The current repo uses **Option B**: `_challenge-docs/` is listed in `.gitignore`.

---

## Intentional Bugs (Pre-Planted)

| # | File | Bug | Difficulty | Exercise |
|---|------|-----|-----------|---------|
| 1 | `lib/permissions.ts` | `indexOf > 0` should be `>= 0` — first permitted source is always excluded | Mid | A |
| 2 | `components/features/item-list/item-list.tsx` | `useMemo` missing `statusFilter` dependency — filter never updates | Junior | A |
| 3 | `components/ui/chip/chip.tsx` | Missing `role="button"`, `onKeyDown`, `tabIndex` — not keyboard accessible | Junior/Mid | A |
| 4 | `app/api/items/[id]/route.ts` | Param not validated — non-existent ID throws 500 instead of 404 | Mid | A |
| 5 | `app/api/recommendations/route.ts` | Stubbed — always returns `[]` | Senior | E |

---

## Exercises by Level

---

### Exercise A — Bug Triage (All Levels)

**Phase 1 (no AI, ~10 min):** "There are bugs planted in this codebase. Find as many as you can
and explain each one without fixing them yet."

**Bugs to assign by level:**
- Junior: bugs #2 and #3 (hooks + a11y)
- Mid: bugs #1, #2, and #3 (logic + hooks + a11y)
- Senior: all four (#1–#4)

**Phase 2 (AI enabled, ~15 min):** Fix the bugs. Observe:
- Do they describe the bug clearly to the AI or just paste the file?
- Do they verify the AI's fix addresses the root cause?
- Do they run the existing tests?

**Multiple valid approaches:**
- Bug #1 (permissions): fix `indexOf`, rewrite with `Set.has()`, or extract a named helper
- Bug #3 (a11y): use native `<button>`, add `role` + `onKeyDown`, or use a Radix primitive

---

### Exercise B — Feature Addition (Mid–Senior)

**Setup:** The item list has search and status filtering but no sort. `filterBarStore` in
`store/items-store.ts` has a `sortBy` field commented out. A `// TODO: sort controls` comment
sits in `filter-bar.tsx`.

**Phase 1 (no AI, ~10 min):** "Walk me through how you would add sorting. Where does state live?
How does it interact with the existing filter? Do you put it in URL params?"

**Phase 2 (AI enabled, ~20 min):** Implement it.

**Things to watch:**
- Do they use the existing Zustand store or invent a new state pattern?
- Do they use CVA variants for the active sort button?
- Do they use `theme-vars.css` semantic tokens for the active indicator color?
- Does sort interact correctly with the existing filter (not reset it on sort change)?
- Do they add a test?

**Bonus signal:** Make sort persist through a page refresh (URL state or `localStorage`).

---

### Exercise C — Component Build (Mid–Senior, UI Focus)

**Setup:** `components/ui/` has `chip.tsx`, `card.tsx`, and `input.tsx`. There is no `badge.tsx`.
The mock data has a `status` field (`pending` | `active` | `resolved`).

**Phase 1 (no AI, ~5 min):** "Read the existing components. Describe the patterns you see."

**Phase 2 (AI enabled, ~20 min):** "Build a `StatusBadge` component using the same patterns."

**Signal checklist:**
- Uses CVA and follows existing variant structure
- Uses CSS custom property tokens for colors (not hardcoded hex)
- Adds `forwardRef` and `displayName`
- `Omit`s conflicting native props
- Writes a test

**Intentional gap:** Does the candidate ask whether the badge needs a11y treatment, or assume
it is decorative?

---

### Exercise D — Code Review & Refactor (Senior+)

**Setup:** Present a realistic PR diff (documented in `_challenge-docs/challenge-D-code-review.md`).
The diff adds a working feature with five reviewable issues.

**Planted issues:**
1. Two sequential `await` calls that should be `Promise.all`
2. Deep import bypassing the barrel export
3. `useEffect` syncing derived state (should be `useMemo` or inline)
4. Inline style hardcoding a hex color instead of a CSS variable token
5. Test asserting on implementation detail (internal state variable)

**Phase 1 (no AI, ~10 min):** Annotate the diff as a PR reviewer.

**Phase 2 (AI enabled, ~15 min):** Refactor the `useEffect` and the sequential awaits.

---

### Exercise E — Integration Task (Specialist / Full-Stack)

**Setup:** `app/api/recommendations/route.ts` always returns `[]` with a comment
`// TODO: fetch from external service`. `lib/mock-recommendation-service.ts` provides the mock.

**Service contract:**
```typescript
interface RecommendationService {
  getForAccount(accountId: string, sourceIds: string[]): Promise<Recommendation[]>
}
```

**Phase 1 (no AI, ~8 min):** "Walk me through what you'd need to do to wire this up safely."
Signal: do they think about auth, permission intersection, error handling, empty `sourceIds`?

**Phase 2 (AI enabled, ~20 min):** Implement the route:
- Validate caller is authenticated (cookie/token)
- Read user's permitted sourceIds from `lib/permissions.ts`
- Pass them to the service and return intersected results
- Return correct status codes for auth failure and service errors

**The one non-negotiable:** user-supplied `sourceIds` must be intersected with the permitted set
before reaching the service.

---

## Backend-Specific Challenges

These are layered on top of the exercises above for full-stack or backend-focused candidates.

### BE-1 — Promise Parallelism (Junior–Mid, ~10 min)
**Location:** `app/api/items/route.ts` has two sequential awaits (fetching items then user).
**Task:** Rewrite using `Promise.all`. Discuss `Promise.allSettled` trade-offs.

### BE-2 — Input Validation (Junior–Mid, ~10 min)
**Location:** `app/api/items/[id]/route.ts` — no param validation.
**Task:** Add validation + return proper 404. Discuss defense-in-depth.

### BE-3 — Auth Middleware (Mid–Senior, ~20 min)
**Task:** Extract the auth check that exists inline in the recommendations route stub into a
reusable middleware/helper pattern. The route should call `requireAuth(request)` and get back
a typed user or a `NextResponse` 401.

### BE-4 — Rate Limiting Concept (Senior, ~15 min discussion)
**No coding required.** Present the recommendations route: "If 10,000 users hit this endpoint
simultaneously, what breaks first? How would you rate-limit without a Redis instance available?"
Signal: in-memory LRU, sliding window, response headers, backpressure.

### BE-5 — Error Boundary at the API Layer (Mid, ~15 min)
**Task:** The recommendations route has no `try/catch`. Add structured error handling:
- Service timeout → 503
- Auth failure → 401
- Unexpected error → 500 with sanitized message (no stack traces in production)

---

## What Each Exercise Tests (Cross-Reference)

| Signal | A (Bug) | B (Feature) | C (Component) | D (Review) | E (Integration) | BE |
|--------|---------|-------------|---------------|------------|-----------------|-----|
| Reads unfamiliar code before writing | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Understands permission / auth model | ✓ | | | | ✓ | ✓ |
| React fundamentals (hooks, rendering) | ✓ | ✓ | | ✓ | | |
| Component API design (CVA, forwardRef, Omit) | | | ✓ | | | |
| CSS variable / design token awareness | | ✓ | ✓ | ✓ | | |
| State architecture (Zustand vs Context vs URL) | | ✓ | | ✓ | | |
| API route patterns (validation, auth, status codes) | ✓ | | | | ✓ | ✓ |
| Async patterns (Promise.all, error handling) | | | | ✓ | ✓ | ✓ |
| Tests behavior, not implementation | | ✓ | ✓ | ✓ | ✓ | |
| Accessibility awareness | ✓ | | ✓ | | | |
| AI usage quality (prompting, verification) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Communication / trade-off reasoning | | ✓ | ✓ | ✓ | ✓ | ✓ |

---

## Recommended Combinations by Seniority

| Level | Recommended exercises | Time | Notes |
|---|---|---|---|
| Junior | A (#2, #3) + C (component) | ~55 min | Focus on hooks and a11y fundamentals |
| Mid-Level | A (#1–#3) + B (feature) | ~55 min | Feature addition is best all-round signal |
| Senior Frontend | D (review) + B or C | ~55 min | Review first — reveals most in annotations |
| Senior Full-Stack | A (#1, #4) + E (integration) + BE-1/BE-2 | ~55 min | Backend-adjacent judgment is the focus |
| Principal / Staff | D (review) + E + BE-4 discussion | ~55 min | Less building, more architectural reasoning |
| UI Specialist | A (a11y + logic) + C (component) | ~55 min | Go deep on design token and CVA awareness |

---

## Scoring Philosophy

Code that compiles is not the bar. The evaluation weights four things roughly equally:

1. **Reading before writing** — did they orient themselves in the codebase before touching it?
2. **Judgment over output** — did they make defensible choices, or just take the first thing the AI suggested?
3. **Communication** — can they explain what they did and why, including where they are uncertain?
4. **AI usage quality** — did they use tools to go faster, or to avoid thinking?

---

## Review & Discuss Prompts (Phase 3, ~15 min)

1. Walk me through what you built. What were the most important decisions?
2. Where did the AI help? Where did it get it wrong or mislead you?
3. What would you do differently with more time?
4. If this code were going to production tomorrow, what concerns you?
5. (Senior+) How would you make this testable if the external service wasn't mockable?
6. (Component exercise) How would you handle a designer asking for a color that doesn't exist in the token system yet?
7. (Integration exercise) If 10,000 users hit this endpoint simultaneously, what breaks first?
8. (Full-stack) How would you add observability to the recommendations route?

---

## Setup Notes

- Seed `mock-data.ts` with 25 items across 5 source IDs and 3 statuses so filter/permission
  interactions are non-trivial
- Keep `theme-vars.css` minimal (6–8 semantic tokens) — readable in 2 min, meaningful in context
- The intentional bugs are subtle enough that a junior misses one and a senior catches all; calibrate
  by having a team member find them cold before using the repo
- Add `_challenge-docs/` to `.gitignore` so it never appears in the candidate's clone
- `README.md` contains only: `npm install && npm run dev`
