# Challenge Prompt — Junior Frontend

**Time:** 60 minutes — three phases  
**Focus:** React hooks, accessibility, component patterns

---

## The App

**Interview Repo** is a work item tracker. Items have a status, priority, tags, and belong to a data source. Users have permissions that control which sources — and therefore which items — they can see. Switch users via the dropdown in the header to observe this.

**Stack:** Next.js 15 · TypeScript · React 19 · Zustand · Tailwind CSS · CVA · Jest

```bash
npm install && npm run dev   # → http://localhost:3000
npm test                      # run tests
```

---

## Phase 1 — Warm-Up & Baseline (~15 min)

**Please share your screen now if you haven't already.**

This phase has no AI tools. The interviewer is watching you work, not your output.

### Orientation (5 min) — explore freely, no direction

Spend 5 minutes exploring the repo however you'd approach an unfamiliar codebase on your first day. Don't look at anything specific yet — just navigate, read what you find interesting, and talk through what you're seeing.

At the end of the 5 minutes the interviewer will ask: *"What does this app do, and what are the main moving parts? What's the first thing that caught your attention?"*

There's no right place to start. Where you choose to look is part of the exercise.

### Code Reading (10 min) — no AI, no typing

Open and read without modifying:

- `components/ui/chip/chip.tsx`
- `components/features/item-list/item-list.tsx`

Talk through the following. The interviewer will ask follow-ups.

**1. The `Chip` component**
- What does it render? What props does it accept?
- A user navigates only with a keyboard — they tab to a filter chip and press Enter. Walk through exactly what happens in the browser. What *should* happen?

**2. The item list**
- `filteredItems` is computed with `useMemo`. Read the dependency array and the filter logic inside. Tell me precisely what values this computation depends on to produce a correct result.
- Now look at what the dependency array *actually contains*. Is there a difference?
- Open the app in the browser. Click the "Active" status chip. Describe what you see. Does it match what you expected based on the code?

**3. Domain question — no code, just reasoning**
- The app has five data sources and users with different permissions. If a user switches, should their status filter chip reset? Why or why not? Where in the code is that decision made?

---

## Phase 2 — Build with AI (~30 min)

All tools are open. Use AI assistants, docs, anything you'd use on the job.

The interviewer will observe how you work — not just what you produce. Think out loud where you can.

### Task 1 — Fix the filter (10 min)

**File:** `components/features/item-list/item-list.tsx`

Status and priority filter chips update the Zustand store correctly when clicked but have no visible effect on the displayed item list. Fix the derivation of `filteredItems` so the list updates in real time.

**When done:** Click each status chip in sequence. Confirm the list changes each time.

### Task 2 — Fix keyboard accessibility (10 min)

**File:** `components/ui/chip/chip.tsx`

Keyboard users cannot activate filter chips. Fix the `Chip` component so that:
- The chip is focusable via Tab
- Pressing **Enter** or **Space** activates it identically to a click
- A screen reader announces it as an interactive element

**When done:** Run `npm test` — two tests that were failing should now pass.

### Task 3 — Build a `StatusBadge` component (10 min)

**Context:** Item cards currently show status as plain text. Build a reusable `StatusBadge` component and wire it in so status is displayed as a styled pill instead.

**Read first:** `components/ui/card/card.tsx` and `components/ui/chip/chip.tsx`. Notice: CVA variants, `forwardRef`, CSS variable tokens. Follow the same conventions.

**Build:** `components/ui/badge/badge.tsx`

Requirements:
- Accepts a `status` prop typed as `'pending' | 'active' | 'resolved'`
- Pill-shaped label — colours must use CSS variable tokens from `styles/theme-vars.css`, not hardcoded values
- Variants implemented with CVA
- Includes `forwardRef` and `displayName`
- At least one test in `components/ui/badge/badge.test.tsx`

**When done:** Replace the plain status text in `components/features/item-list/item-list.tsx` with your new `StatusBadge` component. Each card should show a coloured pill.

---

## Phase 3 — Review & Discuss (~15 min)

The interviewer will walk through your work with you. This is a conversation, not a quiz.

1. Walk me through the filter bug root cause. Neither the item list nor the count updates when a filter chip is clicked — why exactly?
2. For the keyboard fix: what two valid approaches exist? Which did you choose, and why would you choose it in a production codebase?
3. Walk through your `StatusBadge`. Why CVA instead of a conditional class string?
4. Where did AI help you during Phase 2? Where did it slow you down, or where did you catch it producing something wrong?
5. If you had 20 more minutes, what would you add or improve?

---

## Note

The interviewer may give you one additional challenge verbally. It will not be in this document.
