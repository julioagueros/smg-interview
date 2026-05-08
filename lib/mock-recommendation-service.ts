import type { Recommendation } from './types'
import { MOCK_ITEMS } from './mock-data'

/**
 * Contract for the external recommendation service.
 * In production this would be an HTTP client wrapping an external API.
 */
export interface RecommendationService {
  getForAccount(accountId: string, sourceIds: string[]): Promise<Recommendation[]>
}

// ─── Mock Implementation ──────────────────────────────────────────────────────

const MOCK_RECOMMENDATIONS: Recommendation[] = MOCK_ITEMS.slice(0, 15).map((item, index) => ({
  id: `rec-${item.id}`,
  itemId: item.id,
  title: `Recommended: ${item.title}`,
  reason: [
    'Matches your recent activity pattern',
    'High engagement from teammates',
    'Flagged as high priority this week',
    'Related to items you have resolved',
    'Recently updated by your team',
  ][index % 5],
  score: Math.round((0.95 - index * 0.04) * 100) / 100,
  sourceId: item.sourceId,
}))

/**
 * Mock implementation of RecommendationService.
 * Returns recommendations filtered to the provided sourceIds.
 * Simulates ~50ms network latency.
 */
export const mockRecommendationService: RecommendationService = {
  async getForAccount(accountId: string, sourceIds: string[]): Promise<Recommendation[]> {
    await new Promise(resolve => setTimeout(resolve, 50))

    if (!accountId) {
      throw new Error('accountId is required')
    }

    if (sourceIds.length === 0) {
      return []
    }

    const sourceSet = new Set(sourceIds)
    return MOCK_RECOMMENDATIONS.filter(rec => sourceSet.has(rec.sourceId))
  },
}
