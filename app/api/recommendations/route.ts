import { NextResponse, type NextRequest } from 'next/server'
import { mockRecommendationService } from '@/lib/mock-recommendation-service'
import { intersectSourceIds } from '@/lib/permissions'
import { MOCK_USERS } from '@/lib/mock-data'

/**
 * GET /api/recommendations
 *
 * Returns personalised recommendations for the authenticated user.
 *
 * TODO (Exercise E): This route is stubbed. Implement the following:
 *
 *  1. Authentication — validate the caller is authenticated.
 *     Read the user ID from a cookie or Authorization header.
 *     Return 401 if not authenticated.
 *
 *  2. Permission intersection — read the user's permitted sourceIds.
 *     The caller may supply a `sourceIds` query param, but it must be
 *     intersected with the user's permitted set before reaching the service.
 *     Never pass user-supplied sourceIds to the service directly.
 *
 *  3. Service call — call mockRecommendationService.getForAccount().
 *     Handle errors: return 503 on service failure, 500 on unexpected errors.
 *
 *  4. Empty sourceIds — if the intersection is empty, return [] immediately
 *     (do not call the service with an empty array).
 *
 * The mock service is available at lib/mock-recommendation-service.ts.
 * The permission intersection helper is at lib/permissions.ts → intersectSourceIds.
 */
export async function GET(_request: NextRequest) {
  // TODO: implement authentication
  // TODO: implement permission intersection
  // TODO: call mockRecommendationService.getForAccount()

  // Stub — always returns empty
  return NextResponse.json({ data: [], total: 0 })
}
