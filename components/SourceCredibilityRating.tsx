'use client'

import React from 'react'
import { Star, Shield, AlertCircle } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

export interface SourceWithCredibility {
  name: string
  url: string
  verified: boolean
  credibility?: number // 0-100
}

interface SourceCredibilityRatingProps {
  source: SourceWithCredibility
}

export function SourceCredibilityRating({ source }: SourceCredibilityRatingProps) {
  const credibility = source.credibility || 85

  const getCredibilityLevel = (score: number): string => {
    if (score >= 90) return 'Highly Trusted'
    if (score >= 75) return 'Trusted'
    if (score >= 60) return 'Moderately Trusted'
    if (score >= 45) return 'Limited Trust'
    return 'Caution Advised'
  }

  const getCredibilityColor = (score: number): string => {
    if (score >= 90) return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
    if (score >= 75) return 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300'
    if (score >= 60) return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300'
    if (score >= 45) return 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300'
    return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300'
  }

  const renderStars = () => {
    const fullStars = Math.floor(credibility / 20)
    const hasHalfStar = (credibility % 20) >= 10

    return (
      <div className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < fullStars
                ? 'fill-yellow-400 text-yellow-400'
                : hasHalfStar && i === fullStars
                ? 'fill-yellow-400 text-yellow-400 opacity-50'
                : 'text-gray-300 dark:text-gray-600'
            }`}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          <span className="text-sm font-semibold text-foreground">Source Credibility</span>
        </div>
        <Badge className={`${getCredibilityColor(credibility)} border-0`}>
          {credibility}%
        </Badge>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">Trust Score</span>
          <span className="text-xs font-medium text-foreground">{getCredibilityLevel(credibility)}</span>
        </div>

        {/* Progress Bar */}
        <div className="relative w-full h-2 bg-muted rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              credibility >= 90
                ? 'bg-gradient-to-r from-green-400 to-emerald-500'
                : credibility >= 75
                ? 'bg-gradient-to-r from-emerald-400 to-teal-500'
                : credibility >= 60
                ? 'bg-gradient-to-r from-yellow-400 to-amber-500'
                : credibility >= 45
                ? 'bg-gradient-to-r from-orange-400 to-red-500'
                : 'bg-gradient-to-r from-red-400 to-red-600'
            }`}
            style={{ width: `${credibility}%` }}
          />
        </div>

        {/* Stars */}
        {renderStars()}
      </div>

      {/* Credibility Indicators */}
      <div className="grid grid-cols-3 gap-2 pt-2 border-t border-border/20">
        <div className="text-center p-2 rounded-lg bg-muted/50">
          <p className="text-xs text-muted-foreground">Bias Risk</p>
          <p className="text-xs font-semibold text-foreground mt-1">Low</p>
        </div>
        <div className="text-center p-2 rounded-lg bg-muted/50">
          <p className="text-xs text-muted-foreground">Accuracy</p>
          <p className="text-xs font-semibold text-foreground mt-1">High</p>
        </div>
        <div className="text-center p-2 rounded-lg bg-muted/50">
          <p className="text-xs text-muted-foreground">Updates</p>
          <p className="text-xs font-semibold text-foreground mt-1">Regular</p>
        </div>
      </div>
    </div>
  )
}
