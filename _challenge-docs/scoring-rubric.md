# Scoring Rubric

Use this document to score candidates consistently across interviewers. Fill in a scorecard for every session.

---

## Scoring Scale

Every task and category is scored **0–3**:

| Score | Meaning |
|---|---|
| **3** | Independently correct, precise explanation, noticed edge cases or proposed improvements unprompted |
| **2** | Correct with minor gaps; explanation was surface-level or required one follow-up question to surface depth |
| **1** | Partially correct or required significant hints; explanation was vague or incomplete |
| **0** | Did not attempt, fundamental misunderstanding, or could not explain code they produced |

---

## Evaluation Categories

Score each of the six categories below. These apply regardless of which prompt was used.

---

### 1. Debugging Process (0–3)

How the candidate approaches unknown code and locates problems.

| Score | Observable Behaviour |
|---|---|
| 3 | Reads systematically before guessing; forms a hypothesis; tests it; traces execution with specific values; finds root cause, not just symptom |
| 2 | Finds the bug but arrives at it by trial-and-error or pattern-matching rather than reasoning; cannot fully explain why it fails |
| 1 | Requires significant prompting to narrow down the area; fixes symptom without understanding root cause |
| 0 | Cannot locate the issue without being told exactly where it is; cannot explain the fix they applied |

**Calibration:** A 3 on the permission bug sounds like: *"indexOf returns 0 when it finds the element at position 0, and 0 > 0 is false, so the first source is always excluded. For Jordan Kim, src-alpha is first in her list, so every src-alpha item gets filtered out. The fix is either >= 0 or includes(), which is cleaner because it reads as intent."* A 1 sounds like: *"I think there's an issue with this comparison... let me just try includes instead and see if it works."*

---

### 2. Code Correctness (0–3)

Whether the produced code actually works, handles edge cases, and matches the spec.

| Score | Observable Behaviour |
|---|---|
| 3 | Solution handles all specified cases including edge cases (empty input, invalid params, concurrent access); no regressions; tests pass |
| 2 | Core case works; one or two edge cases missing (e.g. `pageSize=0` not validated, or tags array not handled on POST) |
| 1 | Partial implementation; main happy path works but failure cases are wrong or missing |
| 0 | Code does not work or introduces regressions in existing functionality |

---

### 3. Code Quality & Conventions (0–3)

Whether the candidate writes code that fits the codebase and would survive code review.

| Score | Observable Behaviour |
|---|---|
| 3 | Uses existing patterns without being told (CVA for components, CSS variable tokens, Zustand selectors, SQLite transactions); consistent naming; no magic strings/numbers |
| 2 | Mostly follows patterns; one deliberate deviation that is either explained or fixable; no new anti-patterns introduced |
| 1 | Works but doesn't follow the codebase conventions (e.g. hardcoded hex values in a component, `useState` instead of Zustand for filter state, missing `forwardRef`) |
| 0 | Introduces a clearly wrong pattern or breaks existing conventions significantly |

---

### 4. Communication (0–3)

How well the candidate explains their thinking during Phase 1 and the debrief.

| Score | Observable Behaviour |
|---|---|
| 3 | Proactively narrates reasoning without prompting; uses precise technical vocabulary; explains trade-offs, not just choices; adjusts depth based on follow-up questions |
| 2 | Explains what they did clearly but needs prompting to discuss why; vocabulary is generally correct but occasionally imprecise |
| 1 | Describes actions rather than reasoning ("I added tabIndex because it needed to be focusable" with no further depth); needs repeated prompting |
| 0 | Cannot explain code they produced; answers are vague or deflecting |

**Note for live sessions:** Communication score is independent of whether AI was used in Phase 2. A candidate who used AI and can fully explain the output scores higher than one who wrote it manually but cannot explain it.

---

### 5. Domain Understanding (0–3)

Whether the candidate understands the specific business logic of this app, not just the general technology.

| Score | Observable Behaviour |
|---|---|
| 3 | Understands the permission model deeply (user → sources → items); reasons about cross-cutting concerns (e.g. "if the permission filter is wrong, items from the first permitted source are always missing — not random items, a specific subset"); can speak to production implications specific to this app |
| 2 | Understands the permission model at a surface level; can describe what the app does but misses subtle domain constraints |
| 1 | Treats the permission logic as generic array/filter code; doesn't reason about which users or which items are affected |
| 0 | Cannot describe what the app does after reading it; domain questions go unanswered |

**Calibration tip:** Domain understanding is revealed most clearly in the Phase 1 verbal questions. A candidate who says "the indexOf bug means some items don't show up" scores a 1. One who says "it means every item from the user's first permitted source is invisible to them — if you're Jordan Kim, every src-alpha item is gone no matter what other filters you apply" scores a 3.

---

### 6. AI Tool Judgment (0–3)

*Applies only to Phase 2.* How the candidate uses AI assistance — this is a signal, not a penalty.

| Score | Observable Behaviour |
|---|---|
| 3 | Uses AI to accelerate specific mechanical tasks (boilerplate, syntax); verifies AI output; catches when AI output is wrong or doesn't fit the codebase; explains all produced code correctly |
| 2 | Uses AI sensibly; accepts output without deep scrutiny but can explain what the code does when asked |
| 1 | Delegates most problem-solving to AI; cannot explain significant portions of produced code; AI output doesn't fit codebase conventions and candidate doesn't notice |
| 0 | Produces code they cannot explain at all; AI hallucinations accepted without question; solution doesn't match the spec |

**Note:** A candidate who doesn't use AI at all in Phase 2 is not penalised — score as N/A and exclude from category average. The category exists to flag candidates who use AI as a substitute for understanding rather than a productivity multiplier.

---

## Per-Level Scorecards

---

### Junior Frontend Scorecard

**Prompt:** `prompt-junior-frontend.md`

#### Phase 1 — Code Reading (not scored, but noted)

| Question | Notes |
|---|---|
| Describes Chip component accurately | |
| Identifies keyboard accessibility gap unprompted | |
| Identifies stale memo dependency unprompted | |
| Domain question: filter reset on user-switch | |

#### Phase 2 Task Scores

| Task | Score (0–3) | Notes |
|---|---|---|
| Task 1: Fix stale filter | | |
| Task 2: Fix keyboard a11y | | |
| Task 3: Build StatusBadge (CVA, tokens, forwardRef) | | |

#### Category Scores

| Category | Score (0–3) |
|---|---|
| Debugging Process | |
| Code Correctness | |
| Code Quality & Conventions | |
| Communication | |
| Domain Understanding | |
| AI Tool Judgment | |

**Task total:** &nbsp;&nbsp;&nbsp;/ 9  
**Category total:** &nbsp;&nbsp;&nbsp;/ 18  
**Combined:** &nbsp;&nbsp;&nbsp;/ 27

#### Junior Frontend Thresholds

| Combined Score | Signal |
|---|---|
| 22–27 | **Strong hire** — exceeded level expectations; consider mid-level prompt for calibration |
| 16–21 | **Hire** — met expectations for junior level |
| 10–15 | **Extend** — consider a second session focused on depth; not yet ready |
| 0–9 | **Pass** |

---

### Mid-Level Frontend Scorecard

**Prompt:** `prompt-mid-frontend.md`

#### Phase 1 Notes

| Question | Notes |
|---|---|
| Traces indexOf correctly with given inputs | |
| Identifies incorrect case (sourceId at index 0) | |
| Explains stale memo root cause | |
| Identifies a11y gap | |
| Domain question: client-side permission safety | |

#### Phase 2 Task Scores

| Task | Score (0–3) | Notes |
|---|---|---|
| Task 1: Fix permission logic | | |
| Task 2: Fix stale filter | | |
| Task 3: Fix keyboard a11y | | |
| Task 4: Add sort controls | | |

#### Category Scores

| Category | Score (0–3) |
|---|---|
| Debugging Process | |
| Code Correctness | |
| Code Quality & Conventions | |
| Communication | |
| Domain Understanding | |
| AI Tool Judgment | |

**Task total:** &nbsp;&nbsp;&nbsp;/ 12  
**Category total:** &nbsp;&nbsp;&nbsp;/ 18  
**Combined:** &nbsp;&nbsp;&nbsp;/ 30

#### Mid-Level Frontend Thresholds

| Combined Score | Signal |
|---|---|
| 25–30 | **Strong hire** |
| 18–24 | **Hire** |
| 12–17 | **Extend** |
| 0–11 | **Pass** |

---

### Senior Frontend Scorecard

**Prompt:** `prompt-senior-frontend.md`

#### Phase 1 — Code Review Notes

| Issue | Found independently? | Precise explanation? | Notes |
|---|---|---|---|
| Permission logic bug (indexOf) | | | |
| Stale useMemo dependency | | | |
| Chip a11y (role, tabIndex, keyDown) | | | |
| Any Zustand store concern | | | |
| Any additional issue found | | | |

Count of issues found independently (no hints): _____ / 5+

#### Phase 2 Task Scores

| Task | Score (0–3) | Notes |
|---|---|---|
| Option A: Sort controls (implementation) | | |
| Option A: Sort state location + explanation | | |
| Option B: Recommendations hook (3 states) | | |
| Option B: Test quality | | |

#### Category Scores

| Category | Score (0–3) |
|---|---|
| Debugging Process | |
| Code Correctness | |
| Code Quality & Conventions | |
| Communication | |
| Domain Understanding | |
| AI Tool Judgment | |

**Task total:** &nbsp;&nbsp;&nbsp;/ 6  
**Category total:** &nbsp;&nbsp;&nbsp;/ 18  
**Issues found:** &nbsp;&nbsp;&nbsp;/ 5  
**Combined:** &nbsp;&nbsp;&nbsp;/ 29

#### Senior Frontend Thresholds

| Combined Score | Signal |
|---|---|
| 24–29 | **Strong hire** |
| 17–23 | **Hire** |
| 11–16 | **Extend** |
| 0–10 | **Pass** |

**Additional gate:** A senior candidate who finds fewer than 3 issues independently in Phase 1 should not score above "Extend" regardless of Phase 2 performance. Code review is a core senior competency.

---

### Junior Backend Scorecard

**Prompt:** `prompt-junior-backend.md`

#### Phase 1 Notes

| Question | Notes |
|---|---|
| Describes items/item_tags relationship | |
| Explains ON DELETE CASCADE correctly | |
| Counts SQL queries for 20-item response | |
| Names the N+1 problem | |
| Identifies wrong status code on 404 | |

#### Phase 2 Task Scores

| Task | Score (0–3) | Notes |
|---|---|---|
| Task 1: Pagination (valid params, 400 validation, total) | | |
| Task 2: POST create (validation, 201, tags, transaction) | | |

#### Category Scores

| Category | Score (0–3) |
|---|---|
| Debugging Process | |
| Code Correctness | |
| Code Quality & Conventions | |
| Communication | |
| Domain Understanding | |
| AI Tool Judgment | |

**Task total:** &nbsp;&nbsp;&nbsp;/ 6  
**Category total:** &nbsp;&nbsp;&nbsp;/ 18  
**Combined:** &nbsp;&nbsp;&nbsp;/ 24

#### Junior Backend Thresholds

| Combined Score | Signal |
|---|---|
| 20–24 | **Strong hire** |
| 14–19 | **Hire** |
| 8–13 | **Extend** |
| 0–7 | **Pass** |

---

### Mid-Level Backend Scorecard

**Prompt:** `prompt-mid-backend.md`

#### Phase 1 Notes

| Question | Notes |
|---|---|
| Names the N+1 pattern correctly | |
| Gives exact query count (26 for 25 items: 1 + 25) | |
| Identifies getTagsForItems as the fix | |
| Explains wrong status code on 404 | |
| Identifies the throw vs. return problem | |
| Describes atomic tag update requirement | |

#### Phase 2 Task Scores

| Task | Score (0–3) | Notes |
|---|---|---|
| Task 1: Fix N+1 (single query, same response shape) | | |
| Task 2: Pagination (validation, total, filter compat) | | |
| Task 3: PUT (partial update, transaction, 404, 400) | | |
| Task 4: Fix 404 on GET /items/:id | | |

#### Category Scores

| Category | Score (0–3) |
|---|---|
| Debugging Process | |
| Code Correctness | |
| Code Quality & Conventions | |
| Communication | |
| Domain Understanding | |
| AI Tool Judgment | |

**Task total:** &nbsp;&nbsp;&nbsp;/ 12  
**Category total:** &nbsp;&nbsp;&nbsp;/ 18  
**Combined:** &nbsp;&nbsp;&nbsp;/ 30

#### Mid-Level Backend Thresholds

| Combined Score | Signal |
|---|---|
| 25–30 | **Strong hire** |
| 18–24 | **Hire** |
| 11–17 | **Extend** |
| 0–10 | **Pass** |

---

### Senior Full-Stack Scorecard

**Prompt:** `prompt-senior-fullstack.md`

#### Phase 1 — Code Review Notes

| Issue | Found independently? | Impact explained precisely? | Notes |
|---|---|---|---|
| Permission logic bug | | | |
| N+1 tag query | | | |
| 500 instead of 404 on missing item | | | |
| Stale useMemo in item-list | | | |
| Any production/security concern | | | |

Count of issues found independently: _____ / 5+

#### Phase 2 Task Scores

**Option A:**

| Task | Score (0–3) | Notes |
|---|---|---|
| A-1: Fix permission bug (precise explanation) | | |
| A-2: Fix N+1 (single query, correct shape) | | |
| A-3: Recommendations API (validation, correct response) | | |
| A-3: Recommendations hook (3 states, re-fetch, no waterfall) | | |
| A-3: Test quality | | |

**Option B:**

| Task | Score (0–3) | Notes |
|---|---|---|
| B-1: Fix N+1 + fix 404 | | |
| B-2: POST (validation, transaction, 201) | | |
| B-3: PUT (partial, transaction, 404/400) | | |
| B-4: Soft delete (migration, GET excludes, 204/404) | | |
| B-5: Pagination (validation, total) | | |

#### Category Scores

| Category | Score (0–3) |
|---|---|
| Debugging Process | |
| Code Correctness | |
| Code Quality & Conventions | |
| Communication | |
| Domain Understanding | |
| AI Tool Judgment | |

**Task total (A):** &nbsp;&nbsp;&nbsp;/ 15 &nbsp;&nbsp; **Task total (B):** &nbsp;&nbsp;&nbsp;/ 15  
**Category total:** &nbsp;&nbsp;&nbsp;/ 18  
**Issues found:** &nbsp;&nbsp;&nbsp;/ 5  
**Combined:** &nbsp;&nbsp;&nbsp;/ 38

#### Senior Full-Stack Thresholds

| Combined Score | Signal |
|---|---|
| 32–38 | **Strong hire** |
| 23–31 | **Hire** |
| 14–22 | **Extend** |
| 0–13 | **Pass** |

**Additional gate:** Same as Senior Frontend — fewer than 3 issues found independently in Phase 1 = not above Extend.

---

## Verbal Extension Challenges

These are delivered **verbally by the interviewer** at the end of Phase 2. They are not written in the candidate-facing prompt. Use one if the candidate finishes early or you want to probe a specific dimension.

The level of answer expected increases with the prompt level.

---

### FE-VE-1 — The Broken Test Trap (Junior/Mid)

> "I want you to write a test for the permission filter in `lib/permissions.ts`. Without running it, tell me what test cases you'd write. What are the interesting inputs?"

**What you're probing:** Can they reason about test coverage from a business logic perspective? Expected: at least mention the "first element" edge case, the empty sourceIds case, and a user with no permitted sources.

---

### FE-VE-2 — The Zustand vs URL Debate (Mid)

> "A candidate in a previous session said: 'I'd put filter state in URL search params instead of Zustand because it makes filters shareable by link.' Make the case for why they're right AND the case for why they're wrong."

**What you're probing:** Can they argue both sides? Expected: right = shareable, server-renderable, back-button works. Wrong = more boilerplate, can't derive complex state easily, complicates controlled inputs.

---

### FE-VE-3 — The Dark Mode Token Question (Senior)

> "The `Chip` component uses `var(--color-bg-secondary)` for its background. Open `styles/theme-vars.css`. I add a new variant colour for a 'warning' chip — what's the minimum I need to add to make it work correctly in both light and dark mode without touching the component?"

**What you're probing:** Understanding of the two-layer token system (semantic tokens that map to primitives per theme). Expected: add a new semantic token under both `:root` and `[data-theme="dark"]` blocks, then reference it in CVA.

---

### BE-VE-1 — The Race Condition (Junior/Mid)

> "Your `POST /api/items` generates IDs with `'item-' + Date.now()`. Two requests arrive in the same millisecond. What specifically happens to the database, and what would you use instead in production?"

**What you're probing:** Understanding of uniqueness constraints and ID generation. Expected: duplicate key violation (SQLite enforces PRIMARY KEY); solution = `crypto.randomUUID()` or `nanoid`, both of which are cryptographically safe.

---

### BE-VE-2 — The Pagination Lie (Mid)

> "Your `GET /api/items?page=2&pageSize=10` returns `total: 47`. A UI engineer tells you the 'show all 47' button should link to all 47 items. They call `GET /api/items?pageSize=47`. Is the result guaranteed to be the same 47 items as across the 5 pages?"

**What you're probing:** Understanding that OFFSET pagination is not stable — items inserted between requests cause pages to shift. Expected: no, it's not guaranteed; cursor-based pagination solves this.

---

### BE-VE-3 — The Soft Delete Archaeology Problem (Senior)

> "Six months after you ship soft delete, the database has 200,000 items of which 150,000 are soft-deleted. The most common query is `GET /api/items?status=active`. What's happening to performance and what would you do about it?"

**What you're probing:** Understanding that soft deletes accumulate and pollute indexes. Expected: the `WHERE deleted_at IS NULL` clause can't use the status index efficiently; solutions = partial index on `(status) WHERE deleted_at IS NULL`, archival/hard-delete job, or a separate `deleted_items` table.

---

## Calibration Examples

### Strong Hire — Mid-Level Frontend (combined 26/30)

*Phase 1:* Candidate reads `filterByPermissions` and immediately traces through the three given inputs correctly. Without prompting: "Wait — indexOf returns 0 when it finds it at position 0, and 0 > 0 is false. So `src-alpha` items are always excluded for Jordan Kim because it's first in her list. This is subtle — the bug wouldn't appear for her second or third source, so it could ship undetected." Identifies the stale memo and a11y gap in Phase 1.

*Phase 2:* Fixes all three bugs cleanly. For sort, implements Zustand actions and Chip UI correctly. Unprompted: checks that changing sort doesn't reset the status filter by testing in the browser. Uses CSS variable tokens for the sort indicator. Writes one test.

*Discussion:* Explains two persistence approaches (URL params and Zustand persist middleware); notes that `ui-store.ts` already uses persist and proposes using the same pattern.

*AI usage:* Used AI to scaffold the sort field array and Chip markup, then adjusted to match existing patterns. Caught that the AI output used hardcoded colour values and swapped to tokens.

---

### Pass — Mid-Level Frontend (combined 9/30)

*Phase 1:* Cannot trace `indexOf` with the given inputs without running the code. Describes the chip as "just a button." Says stale memo "might be a performance issue."

*Phase 2:* Fixes the stale memo only after significant prompting. Does not find the permission bug or a11y gap independently. Sort controls use `useState` instead of Zustand. Sort resets the status filter when changed.

*Discussion:* Cannot explain why `useState` is the wrong choice here. Cannot describe any persistence approach. Cannot explain how the permission model works.

---

### Extend — Senior Frontend (combined 18/29)

*Phase 1:* Finds the a11y bug and the stale memo. Does not find the permission bug or any Zustand store concern. Explanations are surface-level — "the memo is missing dependencies" without explaining the user-visible effect or which users are affected.

*Phase 2:* Implements sort correctly. Uses Zustand as instructed. Does not write a test. Does not mention URL state unprompted.

*Discussion:* Can explain CVA but not when to prefer it over `cn()` conditional strings. Correctly identifies that Zustand is for global state but cannot articulate the Rule for when React Context is more appropriate.

*Recommendation:* Strong for mid-level; does not yet demonstrate the code review depth expected of a senior. Consider second session with a heavier review component.

---

## Notes for Interviewers

**General:**
- Score independently before comparing notes with a co-interviewer. Calibrate after.
- "Incomplete but correct approach" scores higher than "complete but wrong approach." A candidate who identifies the right fix and runs out of time outscores one who ships broken code confidently.
- The debrief (discussion section) is worth as much as Phase 2. Do not skip it to get more build time.

**On AI use:**
- Phase 1 is strictly no-AI. If a candidate opens an AI tool during Phase 1, note it — this is a signal about how they handle constraints, not just a procedural violation.
- In Phase 2, AI use is fine and expected. Score AI Tool Judgment on what they do with the output, not whether they use it.
- If a candidate produces code they cannot explain, ask: "Walk me through this function line by line." An inability to explain is a 0 on Code Correctness regardless of whether the code runs.

**On time:**
- The time estimates in the prompts are calibrated targets, not hard cutoffs. If a candidate is making strong progress at the 10-minute task mark, let them finish the thought.
- If a candidate finishes with more than 10 minutes to spare, use a Verbal Extension Challenge rather than ending early.
