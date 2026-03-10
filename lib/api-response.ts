import { NextResponse } from 'next/server'

export interface ApiSuccessResponse<T = any> {
  success: true
  data: T
  message?: string
  timestamp: string
}

export interface ApiErrorResponse {
  success: false
  error: string
  code: string
  timestamp: string
  details?: Record<string, any>
}

export type ApiResponse<T = any> = ApiSuccessResponse<T> | ApiErrorResponse

/**
 * Create a standardized success response
 */
export function successResponse<T>(
  data: T,
  message?: string,
  status = 200
): NextResponse<ApiSuccessResponse<T>> {
  return NextResponse.json(
    {
      success: true,
      data,
      message,
      timestamp: new Date().toISOString()
    },
    { status }
  )
}

/**
 * Create a standardized error response
 */
export function errorResponse(
  error: string,
  code = 'INTERNAL_ERROR',
  status = 500,
  details?: Record<string, any>
): NextResponse<ApiErrorResponse> {
  return NextResponse.json(
    {
      success: false,
      error,
      code,
      timestamp: new Date().toISOString(),
      details
    },
    { status }
  )
}

/**
 * Validate required fields in request body
 */
export function validateRequired(
  body: any,
  fields: string[]
): { valid: boolean; missing: string[] } {
  const missing = fields.filter(field => !body[field])
  return {
    valid: missing.length === 0,
    missing
  }
}

/**
 * Safe error logging that doesn't expose sensitive info
 */
export function logError(context: string, error: any) {
  const message = error instanceof Error ? error.message : String(error)
  const stack = error instanceof Error ? error.stack : undefined
  
  console.error(`[Facto API] ${context}:`, message)
  if (stack && process.env.NODE_ENV === 'development') {
    console.error(stack)
  }
}
