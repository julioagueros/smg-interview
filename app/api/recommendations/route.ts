import { NextResponse, type NextRequest } from 'next/server'
import { mockRecommendationService } from '@/lib/mock-recommendation-service'
import { intersectSourceIds } from '@/lib/permissions'
import { MOCK_USERS } from '@/lib/mock-data'

/**
 * GET /api/recommendations
 *
 * Returns personalised recommendations for the authenticated user.
 */
export async function GET(_request: NextRequest) {
  return NextResponse.json({ data: [], total: 0 })
}
