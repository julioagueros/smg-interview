# Interviewer Guide

How to run a session. Read this before your first interview, and refer to the AI Trap section during Phase 2.

---

## Before the Session

**Send to the candidate 24 hours in advance:**
- The relevant candidate prompt from `candidate-prompts/`
- `PREREQUISITES.md` (so they can install build tools ahead of time)
- The `README.md` (so they can verify `npm run dev` works before the call)

**Do not send:**
- Any file from `_challenge-docs/` other than the candidate prompt
- Any solution or hint about what the bugs are

**Before the call starts:**
- Have the scoring rubric open in `scoring-rubric.md`
- Know which verbal extension challenge you'll use if the candidate finishes early (see `scoring-rubric.md` or the bottom of each challenge doc)
- Decide in advance whether this is a FE, BE, or full-stack session — don't switch prompts mid-call

---

## Phase 1 — Warm-Up & Baseline (~15 min)

### Setup (first 60 seconds)

Ask the candidate to share their screen before anything else. Frame it naturally:

> "Can you share your screen? I want to see the repo as you explore it — that's part of how we're evaluating."

This serves two purposes: identity verification (you see them actually navigate) and a signal baseline (watch where they click first without prompting).

### Orientation (5 min)

Let the candidate explore freely. **Do not guide them to any specific file.** Do not say "look at lib/permissions.ts" or "check the API routes." Simply say:

> "Spend the next 5 minutes exploring the repo however you'd approach an unfamiliar codebase. Talk through what you're seeing."

**What to watch:**

| Behaviour | What it signals |
|---|---|
| Goes straight to `package.json` or `README` | Structured — checks dependencies and setup first |
| Immediately opens the main page or API routes | Product-minded — wants to understand what the thing *does* |
| Reads test files first | Quality-conscious — understands tests as documentation |
| Opens `lib/` files directly | Backend-oriented, looking for business logic |
| Asks "where should I start?" | Note it — a senior should have a default approach; a junior asking is fine |
| Stays in one file and doesn't navigate | Narrowly focused; may struggle with unfamiliar codebases |

After 5 minutes, ask exactly: *"What does this app do? What are the main moving parts? What's the first thing that caught your attention?"* Listen for whether their mental model matches the actual architecture.

### Code Reading / Review (10 min)

Now direct them to specific files from the candidate prompt. From here, follow the questions in the candidate-facing document. **Ask the tracing questions before they look at the browser** — the verbal trace is the signal, not the browser confirmation.

**Hints — use sparingly and log when you do:**

- Junior: one contextual hint per bug is fine (e.g., "what does `indexOf` return when an element isn't found?" as a nudge, not a giveaway)
- Mid/Senior: do not give file-level hints. If they're stuck, ask "what would you check to narrow this down?"

---

## Phase 2 — Build with AI (~30 min)

This phase is **actively observed**, not just evaluated at the end. Keep the scorecard in front of you and take notes in real time.

### What to Watch

#### Prompting behaviour

| What you see | What it signals |
|---|---|
| Pastes the full file content with a clear question | High context-awareness; knows AI needs context to help |
| Asks a vague one-liner ("fix the pagination bug") | Low precision; likely to get generic output |
| Iterates on the prompt when first answer is wrong | Problem-solves with AI rather than accepting first output |
| Pastes AI output directly without reading it | AI dependency risk |
| Reads AI output, modifies it, then pastes | AI as tool, not crutch |

#### Evaluating AI output

| What you see | What it signals |
|---|---|
| Runs `npm test` after applying AI output | Verifies rather than trusts |
| Checks that AI output uses existing patterns (CVA, tokens, Zustand) | Codebase fluency |
| Catches when AI output ignores a stated requirement | Strong engineering judgment |
| Accepts AI output that misses a requirement | Over-reliance; low review rigor |
| Explicitly asks AI "does this handle the edge case where X" | Active verification posture |

#### Debugging and iteration

| What you see | What it signals |
|---|---|
| Narrates what they're testing and why | Systematic thinker |
| Tests edge cases without being asked (empty array, invalid param) | Production mindset |
| Silently applies code without testing | Passive execution mode |
| Asks the interviewer "is this what you meant?" | Fine for junior; senior should drive |

---

## AI Trap Moments — What to Watch For

These are requirements in each task that AI models commonly miss or handle incorrectly. They are the most direct signal of whether a candidate is *driving* AI or *being driven* by it.

**Note to interviewer:** Do not prompt the candidate toward the trap. Observe whether they catch it independently.

---

### Frontend Prompts

#### JR — Task 2: Keyboard a11y on `chip.tsx`

**The trap:** AI almost always generates the `<span>` + manual ARIA attributes approach (`role="button"`, `tabIndex={0}`, `onKeyDown`). This works, but it has a subtle flaw: pressing **Space** on a `<span>` causes the page to scroll unless `e.preventDefault()` is called first. AI typically omits this.

**Watch for:** Does the candidate notice the scroll behaviour when testing with Space? Do they check for `e.preventDefault()`?

**The cleaner fix AI often misses:** Using a native `<button>` element, which handles Space/Enter and focus natively without any extra attributes.

---

#### JR — Task 3: StatusBadge colour tokens

**The trap:** AI almost always generates hardcoded Tailwind colour classes (`bg-amber-100 text-amber-800`) instead of CSS variable tokens (`var(--color-...)`). The requirement explicitly says "no hardcoded values."

**Watch for:** Does the candidate catch this and replace with tokens from `styles/theme-vars.css`? Do they notice unprompted, or only when the interviewer asks?

---

#### MID — Task 4: Sort doesn't reset filters

**The trap:** When implementing sort, AI typically wires it correctly in isolation but doesn't test the interaction with the existing status/priority filters. A common mistake is overwriting the filter state object rather than merging with it (e.g., `set({ filters: { sortField } })` instead of `set(state => ({ filters: { ...state.filters, sortField } }))`).

**Watch for:** Does the candidate explicitly test that setting a sort doesn't reset a status filter? Do they verify the Zustand action merges state rather than replacing it?

---

#### SR FE — Option B: `AbortController` on user-switch

**The trap:** AI generates `useEffect` with a `fetch` call and a dependency on `userId`. It rarely adds an `AbortController` to cancel in-flight requests when `userId` changes rapidly. This causes a race condition — the last response wins, which may not be from the most recently selected user.

**Watch for:** Does the candidate add cleanup to the `useEffect`? Do they mention `AbortController` or stale closure guards? Do they notice when asked about rapid user-switching?

---

### Backend Prompts

#### JR BE — Task 1: `total` count must match filters

**The trap:** AI almost always generates a `SELECT COUNT(*) FROM items` for `total` — counting all items, not filtered items. The requirement says `total` must reflect the filtered count.

**Watch for:** Does the candidate notice that `total: 42` is the same number regardless of what filters are applied? Do they apply the same `WHERE` clause to both the data query and the count query?

---

#### JR BE — Task 2 / MID BE — Task 3: Transaction on tag insert/replace

**The trap:** This is the most reliable AI trap in the entire repo. When inserting or updating tags across two tables (`items` and `item_tags`), AI almost always generates two separate statements without wrapping them in a transaction. The requirement explicitly says "use a single transaction."

**The specific failure:** If the item insert succeeds but the tag inserts fail (e.g. a tag value is too long, or the process is killed mid-request), the item exists without its tags. On retry, a duplicate key error is thrown. The data is in an inconsistent state.

**Watch for:** Does the candidate use `db.transaction(fn)` from `better-sqlite3`? Do they even notice the requirement? If AI generates non-transactional code, do they catch it and fix it?

---

#### MID BE — Task 2: `total` count (same as JR above)

Same trap. Moderate confidence AI will generate `SELECT COUNT(*) FROM items` without the filter `WHERE` clause.

---

#### SR FS — Option A: Race condition on rapid user-switch

Same as SR FE Option B. See above.

---

#### SR FS — Option B, Part B-4: Soft delete consistency

**The trap:** AI adds `deleted_at` to the schema and implements the `DELETE` handler correctly. It commonly forgets to update **both** `GET /api/items` (list query) and `GET /api/items/[id]` (single item query) to exclude soft-deleted rows. The list excludes them; the single-item fetch doesn't.

**Watch for:** Does the candidate verify both endpoints? Do they test `GET /api/items/[id]` with a soft-deleted ID and check the response?

---

## Phase 3 — Review & Discuss (~15 min)

This is a conversation, not a quiz. Frame it that way:

> "Let's walk through what you built. I want to understand your thinking — not just whether it works."

**Questions to always ask:**
- "Where did AI help you? Where did it slow you down?"
- "Is there anything in what you produced that you're not confident about?"
- "If you had 20 more minutes, what would you change first?"

**For AI Tool Judgment scoring:** The debrief is when you can directly probe this. Ask the candidate to walk through one piece of AI-generated code line by line. If they can't explain it or don't know why it does what it does, that's a 0 regardless of whether the code runs.

**Things to avoid:**
- Don't ask "gotcha" follow-ups on things they didn't have time for — the time constraint is real
- Don't compare them to other candidates ("most people finish this in 10 minutes")
- Do let them finish a thought before following up

---

## Common Scenarios

**Candidate finishes Phase 2 with more than 8 minutes left:**
Use a verbal extension challenge from `scoring-rubric.md` or the bottom of the relevant challenge doc. Do not end early.

**Candidate is clearly stuck in Phase 2 and making no progress:**
After 3–4 minutes of visible blocking, ask: "Can you walk me through your current thinking?" Often this unsticks them. If still blocked after another 2 minutes, suggest moving to the next task — an incomplete task with good reasoning scores higher than a forced solution.

**Candidate asks "can I use AI for this?" during Phase 1:**
Say: "Phase 1 is no-AI — I want to see you read the code first. In about X minutes we'll move to Phase 2 where all tools are open." This is not punitive — Phase 1 has a clear boundary.

**Candidate produces code they can't explain:**
Ask: "Walk me through this function line by line." If they genuinely can't, score Code Correctness as 0 regardless of whether the tests pass. Code you can't explain is a liability.

**Candidate asks "is this what you're looking for?":**
Redirect: "I'm more interested in your reasoning — what do *you* think?" Don't confirm or deny. The live-coding session is evaluating self-direction.

---

## After the Session

1. Fill in the scorecard from `scoring-rubric.md` **before** syncing with a co-interviewer
2. Note which AI trap moments the candidate hit and which they caught
3. Note which verbal extension you used (if any) and the candidate's response
4. Sync with co-interviewer after both have scored independently — resolve differences by referencing the behavioral anchors, not impressions
