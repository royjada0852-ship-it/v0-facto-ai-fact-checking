import { NextRequest } from 'next/server'
import { successResponse, errorResponse, logError } from '@/lib/api-response'

export interface Trend {
  id: string
  claim: string
  category: string
  occurrences: number
  trend: 'up' | 'down' | 'stable'
  trendPercentage: number
  verdict: 'True' | 'False' | 'Misleading' | 'Unverified'
  lastSeen: string
}

export interface TrendsResponse {
  trends: Trend[]
  total: number
  period: 'daily' | 'weekly' | 'monthly'
  generatedAt: string
}

/**
 * Get trending misinformation claims
 * TODO: Integrate with analytics database
 * Fetch real trend data based on fact-check submissions
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const period = (searchParams.get('period') as 'daily' | 'weekly' | 'monthly') || 'daily'
    const limit = parseInt(searchParams.get('limit') || '10', 10)

    // Validate parameters
    if (!['daily', 'weekly', 'monthly'].includes(period)) {
      return errorResponse(
        'Invalid period. Must be: daily, weekly, or monthly',
        'INVALID_PERIOD',
        400
      )
    }

    if (limit < 1 || limit > 50) {
      return errorResponse(
        'Limit must be between 1 and 50',
        'INVALID_LIMIT',
        400
      )
    }

    // Mock trending data
    const mockTrends: Trend[] = [
      {
        id: 'trend-1',
        claim: 'New AI model will replace all jobs',
        category: 'Technology',
        occurrences: 1250,
        trend: 'up',
        trendPercentage: 45,
        verdict: 'Misleading',
        lastSeen: new Date().toISOString()
      },
      {
        id: 'trend-2',
        claim: 'Microchips in vaccines for tracking',
        category: 'Health',
        occurrences: 890,
        trend: 'down',
        trendPercentage: -22,
        verdict: 'False',
        lastSeen: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 'trend-3',
        claim: 'Climate change is a hoax',
        category: 'Science',
        occurrences: 756,
        trend: 'stable',
        trendPercentage: 0,
        verdict: 'False',
        lastSeen: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 'trend-4',
        claim: 'Election will be rigged',
        category: 'Politics',
        occurrences: 1120,
        trend: 'up',
        trendPercentage: 32,
        verdict: 'Misleading',
        lastSeen: new Date().toISOString()
      },
      {
        id: 'trend-5',
        claim: 'Celebrities promote dangerous supplement',
        category: 'Health',
        occurrences: 645,
        trend: 'up',
        trendPercentage: 18,
        verdict: 'Misleading',
        lastSeen: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString()
      },
    ]

    const trends = mockTrends.slice(0, limit)

    const response: TrendsResponse = {
      trends,
      total: trends.length,
      period,
      generatedAt: new Date().toISOString()
    }

    return successResponse(response, 'Trending misinformation retrieved', 200)
  } catch (error) {
    logError('Trends API', error)
    return errorResponse(
      'Failed to retrieve trends',
      'TRENDS_RETRIEVAL_FAILED',
      500
    )
  }
}
