'use client'

import React from 'react'

/**
 * Animated skeleton for loading states
 */
function SkeletonPulse({ className = '' }: { className?: string }) {
  return (
    <div
      className={`bg-muted rounded animate-pulse ${className}`}
      aria-hidden="true"
    />
  )
}

/**
 * Fact-check result skeleton
 */
export function FactCheckSkeleton() {
  return (
    <div className="space-y-4">
      {/* Verdict Section */}
      <div className="space-y-3">
        <SkeletonPulse className="h-8 w-32" />
        <SkeletonPulse className="h-12 w-full" />
        <div className="flex gap-3">
          <SkeletonPulse className="h-8 w-24" />
          <SkeletonPulse className="h-8 w-20" />
        </div>
      </div>

      {/* Explanation Section */}
      <div className="space-y-2 pt-4 border-t">
        <SkeletonPulse className="h-6 w-32" />
        <SkeletonPulse className="h-4 w-full" />
        <SkeletonPulse className="h-4 w-5/6" />
        <SkeletonPulse className="h-4 w-4/6" />
      </div>

      {/* Sources Section */}
      <div className="space-y-3 pt-4 border-t">
        <SkeletonPulse className="h-6 w-24" />
        <div className="space-y-2">
          <SkeletonPulse className="h-12 w-full" />
          <SkeletonPulse className="h-12 w-full" />
          <SkeletonPulse className="h-12 w-full" />
        </div>
      </div>
    </div>
  )
}

/**
 * News card skeleton
 */
export function NewsCardSkeleton() {
  return (
    <div className="space-y-3">
      <SkeletonPulse className="h-40 w-full rounded-lg" />
      <SkeletonPulse className="h-6 w-full" />
      <SkeletonPulse className="h-4 w-full" />
      <SkeletonPulse className="h-4 w-2/3" />
      <div className="flex gap-2 pt-2">
        <SkeletonPulse className="h-6 w-16" />
        <SkeletonPulse className="h-6 w-20" />
      </div>
    </div>
  )
}

/**
 * Multiple news cards skeleton (grid)
 */
export function NewsGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <NewsCardSkeleton key={i} />
      ))}
    </div>
  )
}

/**
 * Analysis progress skeleton
 */
export function AnalysisProgressSkeleton() {
  return (
    <div className="space-y-4">
      <SkeletonPulse className="h-2 w-full rounded-full" />
      <div className="space-y-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex gap-3">
            <SkeletonPulse className="h-5 w-5 rounded-full flex-shrink-0" />
            <SkeletonPulse className="h-5 w-full" />
          </div>
        ))}
      </div>
    </div>
  )
}

/**
 * Table row skeleton
 */
export function TableRowSkeleton({ columns = 4 }: { columns?: number }) {
  return (
    <div className="flex gap-4">
      {Array.from({ length: columns }).map((_, i) => (
        <SkeletonPulse key={i} className="h-12 flex-1" />
      ))}
    </div>
  )
}

/**
 * Card skeleton with header and content
 */
export function CardSkeleton() {
  return (
    <div className="space-y-4 p-4 border rounded-lg">
      <SkeletonPulse className="h-6 w-32" />
      <div className="space-y-2">
        <SkeletonPulse className="h-4 w-full" />
        <SkeletonPulse className="h-4 w-5/6" />
      </div>
      <SkeletonPulse className="h-10 w-24" />
    </div>
  )
}
