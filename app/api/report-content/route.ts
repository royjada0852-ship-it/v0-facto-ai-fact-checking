import { NextRequest } from 'next/server'
import { successResponse, errorResponse, validateRequired, logError } from '@/lib/api-response'

export type ReportType = 'misinformation' | 'harmful_content' | 'spam' | 'copyright' | 'other'

export interface ReportContentRequest {
  contentUrl?: string
  contentType: 'text' | 'image' | 'video' | 'article'
  reportType: ReportType
  description: string
  contactEmail?: string
}

export interface ReportResponse {
  success: boolean
  reportId: string
  message: string
  status: 'pending_review' | 'submitted' | 'error'
  estimatedReviewTime?: string
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { contentUrl, contentType, reportType, description, contactEmail } = body as ReportContentRequest

    // Validate required fields
    const validation = validateRequired(body, ['contentType', 'reportType', 'description'])
    if (!validation.valid) {
      return errorResponse(
        `Missing required fields: ${validation.missing.join(', ')}`,
        'INVALID_REQUEST',
        400
      )
    }

    // Validate report type
    const validReportTypes: ReportType[] = ['misinformation', 'harmful_content', 'spam', 'copyright', 'other']
    if (!validReportTypes.includes(reportType)) {
      return errorResponse(
        `Invalid report type. Must be one of: ${validReportTypes.join(', ')}`,
        'INVALID_REPORT_TYPE',
        400
      )
    }

    // Validate description length
    if (description.length < 10 || description.length > 2000) {
      return errorResponse(
        'Description must be between 10 and 2000 characters',
        'INVALID_DESCRIPTION',
        400
      )
    }

    // Validate email if provided
    if (contactEmail && !isValidEmail(contactEmail)) {
      return errorResponse(
        'Invalid email address',
        'INVALID_EMAIL',
        400
      )
    }

    const reportId = generateReportId()
    
    // TODO: Integrate with actual reporting system:
    // - Send to content moderation queue
    // - Store in reports database
    // - Send notification to moderation team
    // - Integrate with social media platform APIs

    logError(`Report submitted`, {
      reportId,
      reportType,
      contentType,
      hasUrl: !!contentUrl,
      timestamp: new Date().toISOString()
    })

    return successResponse(
      {
        success: true,
        reportId,
        message: 'Thank you for reporting. Our team will review this content shortly.',
        status: 'pending_review',
        estimatedReviewTime: '24-48 hours'
      },
      'Report submitted successfully',
      201
    )
  } catch (error) {
    logError('Report-content API', error)
    return errorResponse(
      'Failed to submit report',
      'REPORT_FAILED',
      500
    )
  }
}

/**
 * Generate unique report ID
 */
function generateReportId(): string {
  return `report-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

/**
 * Basic email validation
 */
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email) && email.length <= 254
}
