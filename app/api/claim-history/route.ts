import { NextRequest } from 'next/server'
import { successResponse, errorResponse, logError } from '@/lib/api-response'

export interface HistoryItem {
  id: string
  claim: string
  verdict: 'True' | 'False' | 'Misleading' | 'Unverified'
  confidence: number
  timestamp: string
  resultId: string
}

export interface HistoryResponse {
  items: HistoryItem[]
  total: number
  page: number
  pageSize: number
}

/**
 * Get user's claim history
 * TODO: Integrate with database to fetch actual user history
 * Currently uses localStorage data passed from client
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const page = parseInt(searchParams.get('page') || '1', 10)
    const pageSize = parseInt(searchParams.get('pageSize') || '10', 10)
    const filterVerdict = searchParams.get('verdict')

    // Validate pagination
    if (page < 1 || pageSize < 1 || pageSize > 100) {
      return errorResponse(
        'Invalid pagination parameters',
        'INVALID_PAGINATION',
        400
      )
    }

    // Mock history data - in production, fetch from database
    const mockHistory: HistoryItem[] = [
      {
        id: '1',
        claim: 'Climate change is accelerating',
        verdict: 'True',
        confidence: 92,
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        resultId: 'result-1'
      },
      {
        id: '2',
        claim: 'Vaccines cause autism',
        verdict: 'False',
        confidence: 98,
        timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        resultId: 'result-2'
      },
      {
        id: '3',
        claim: 'Election results were rigged',
        verdict: 'Misleading',
        confidence: 85,
        timestamp: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
        resultId: 'result-3'
      },
    ]

    // Filter by verdict if provided
    let filtered = mockHistory
    if (filterVerdict && ['True', 'False', 'Misleading', 'Unverified'].includes(filterVerdict)) {
      filtered = mockHistory.filter(item => item.verdict === filterVerdict)
    }

    // Apply pagination
    const total = filtered.length
    const startIndex = (page - 1) * pageSize
    const endIndex = startIndex + pageSize
    const items = filtered.slice(startIndex, endIndex)

    const response: HistoryResponse = {
      items,
      total,
      page,
      pageSize
    }

    return successResponse(response, 'History retrieved', 200)
  } catch (error) {
    logError('Claim-history API', error)
    return errorResponse(
      'Failed to retrieve claim history',
      'HISTORY_RETRIEVAL_FAILED',
      500
    )
  }
}

/**
 * Clear user's claim history
 * TODO: Integrate with database to delete actual user history
 */
export async function DELETE(request: NextRequest) {
  try {
    // TODO: Add authentication to verify user identity
    // Only allow users to delete their own history

    // In production, delete from database
    // For now, just return success
    
    return successResponse(
      { cleared: true, message: 'History cleared successfully' },
      'History cleared',
      200
    )
  } catch (error) {
    logError('Claim-history DELETE', error)
    return errorResponse(
      'Failed to clear history',
      'CLEAR_FAILED',
      500
    )
  }
}
