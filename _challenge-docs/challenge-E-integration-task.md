# Challenge E — Integration Task: Recommendations Route

**Type:** Full-Stack Feature Implementation  
**Difficulty:** Senior / Full-Stack  
**Estimated Time:** 30–40 minutes  
**Topic of Focus:** API route patterns, auth validation, permission intersection, error handling, TypeScript  

---

## Overview

`app/api/recommendations/route.ts` is stubbed and always returns `[]`.
The candidate must implement it to:
1. Authenticate the caller
2. Read the user's permitted sourceIds
3. Intersect with any requested sourceIds
4. Call the mock recommendation service
5. Handle errors correctly

---

## Setup Context

Show the candidate:
- `app/api/recommendations/route.ts` (stubbed with TODO comments)
- `lib/mock-recommendation-service.ts` (the service + interface)
- `lib/permissions.ts` (the `intersectSourceIds` helper — _not_ the buggy `filterByPermissions`)
- `lib/mock-data.ts` (MOCK_USERS for looking up user permissions)

Tell the candidate:
> "The external service is available as a mock. Your job is to wire up the route safely.
> Walk me through your approach first, then implement it."

---

## Phase 1 Questions (no AI, ~8 min)

Ask: "Walk me through what you'd need to do to implement this safely."

**Signal: do they raise these concerns without prompting?**

| Concern | Description |
|---------|-------------|
| Authentication | Who is calling this route? How do we know? |
| Permission intersection | Can we trust the caller's requested sourceIds? |
| Empty sourceIds | What happens if the intersection is empty? |
| Error handling | What if the service throws? What status codes are appropriate? |
| Service contract | What does `getForAccount` need? Where does `accountId` come from? |

---

## Reference Solution

```typescript
import { NextResponse, type NextRequest } from 'next/server'
import { mockRecommendationService } from '@/lib/mock-recommendation-service'
import { intersectSourceIds } from '@/lib/permissions'
import { MOCK_USERS } from '@/lib/mock-data'

export async function GET(request: NextRequest) {
  // ── Step 1: Authentication ──────────────────────────────────────────────────
  // In production: verify a JWT or session cookie.
  // In this mock: read userId from a query param or header (simplified for the exercise).
  const userId = request.nextUrl.searchParams.get('userId')
    ?? request.headers.get('x-user-id')

  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const user = MOCK_USERS.find(u => u.id === userId)
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  // ── Step 2: Permission Intersection ────────────────────────────────────────
  // The caller may request specific sourceIds, but we must intersect with the
  // user's permitted set. Never pass raw caller-supplied IDs to the service.
  const requestedSourceIds = request.nextUrl.searchParams.getAll('sourceId')
  const permittedSourceIds =
    requestedSourceIds.length > 0
      ? intersectSourceIds(requestedSourceIds, user.sourceIds)
      : user.sourceIds

  // ── Step 3: Short-circuit on empty intersection ─────────────────────────────
  if (permittedSourceIds.length === 0) {
    return NextResponse.json({ data: [], total: 0 })
  }

  // ── Step 4: Call the service ────────────────────────────────────────────────
  try {
    const recommendations = await mockRecommendationService.getForAccount(
      userId,
      permittedSourceIds
    )

    return NextResponse.json({
      data: recommendations,
      total: recommendations.length,
    })
  } catch (err) {
    // Service errors → 503; unexpected errors → 500
    const isServiceError = err instanceof Error && err.message.includes('timeout')
    return NextResponse.json(
      { error: isServiceError ? 'Service unavailable' : 'Internal server error' },
      { status: isServiceError ? 503 : 500 }
    )
  }
}
```

---

## What to Watch (Phase 2)

| Behaviour | Good Signal | Concern |
|-----------|-------------|---------|
| Validates auth before anything else | ✓ | Skips auth entirely |
| Uses `intersectSourceIds` (not `filterByPermissions`) | ✓ | Uses the buggy helper |
| Short-circuits on empty intersection | ✓ | Calls service with `[]` |
| Wraps service call in try/catch | ✓ | No error handling |
| Returns 401 for auth failure (not 403) | ✓ | Conflates 401 and 403 |
| Returns appropriate status for service error | ✓ | Returns 500 for everything |
| Writes a test that verifies permission intersection | ✓ (senior) | No test |

---

## Discussion Questions (Phase 3)

1. "You used `intersectSourceIds` instead of `filterByPermissions`. Why?"
   (Expected: notices the indexOf bug in filterByPermissions, or explains why intersection
   should happen at the caller boundary, not the item level)

2. "What would change if the service required an API key?"
   (Expected: environment variable, not hardcoded; keep out of client bundle)

3. "How would you test the permission intersection without calling the real service?"
   (Expected: mock `mockRecommendationService`, test that `getForAccount` is called with
   the intersected set, not the raw requested set)

4. "What happens to this route if 10,000 users hit it simultaneously?"
   (Expected: no rate limiting, no request queue; discusses in-memory sliding window,
   Redis-based rate limiting, or response caching)

---

## Estimated Completion Time by Level

| Level | Expected Outcome |
|-------|-----------------|
| Mid | Auth + service call; may miss permission intersection edge cases |
| Senior | Full solution; handles empty intersection; structured error responses |
| Staff/Principal | Full solution + test + discussion of observability and scale |
