# Challenge Documentation

> **INTERVIEWER ONLY** — This folder is listed in `.gitignore` and will not appear in the
> candidate's clone of the repository.

---

## Overview

This folder contains the full documentation for every coding challenge planted in the repo,
including solutions, difficulty ratings, estimated completion times, and suggested groupings
by candidate level.

---

## Files

| File | Contents |
|------|----------|
| `challenge-A-bug-triage.md` | Bugs #1–#4: solutions, hints, what to look for |
| `challenge-B-feature-addition.md` | Sort feature: design considerations, implementation approach |
| `challenge-C-component-build.md` | StatusBadge component: reference solution, grading rubric |
| `challenge-D-code-review.md` | PR diff: full diff text, issue explanations, refactor solutions |
| `challenge-E-integration-task.md` | Recommendations route: full implementation, edge cases |
| `groupings.md` | Suggested exercise combos by seniority level with time estimates |

---

## How to Use This Repo

1. **Before the interview:** Review `groupings.md` to pick the right exercise set for the
   candidate's level. Remove or skim the specific challenge file so you know the bugs cold.

2. **During the interview:** Keep this folder open in a separate window. Use the hints section
   if the candidate is stuck beyond the expected time box.

3. **After the interview:** Score using the rubric in each challenge file. Weight communication
   and reasoning equally with working code.

---

## Hiding This Folder from Candidates

This folder is already in `.gitignore`. To confirm:

```bash
cat .gitignore | grep _challenge
# → _challenge-docs/
```

If you want to share the repo publicly (e.g. on GitHub), the folder will not be committed.
Keep a local copy on the interviewer machine or store it in a private branch (`interviewer`).
