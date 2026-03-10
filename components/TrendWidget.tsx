'use client'

import React, { useState, useEffect } from 'react'
import { TrendingUp, TrendingDown, Zap } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'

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

interface TrendWidgetProps {
  limit?: number
  period?: 'daily' | 'weekly' | 'monthly'
}

export function TrendWidget({
  limit = 5,
  period = 'daily'
}: TrendWidgetProps) {
  const [trends, setTrends] = useState<Trend[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fetch trends from API
    const fetchTrends = async () => {
      try {
        const response = await fetch(`/api/trends?period=${period}&limit=${limit}`)
        const data = await response.json()
        if (data.success) {
          setTrends(data.data.trends)
        }
      } catch (error) {
        console.error('[TrendWidget] Error fetching trends:', error)
        // Use fallback data
        setTrends(FALLBACK_TRENDS.slice(0, limit))
      } finally {
        setLoading(false)
      }
    }

    fetchTrends()
  }, [limit, period])

  const getVerdictStyles = (verdict: string) => {
    switch (verdict) {
      case 'True':
        return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
      case 'False':
        return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300'
      case 'Misleading':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300'
      default:
        return 'bg-gray-100 dark:bg-gray-900/30 text-gray-700 dark:text-gray-300'
    }
  }

  if (loading) {
    return (
      <div className="animate-pulse space-y-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-20 bg-muted rounded-lg" />
        ))}
      </div>
    )
  }

  if (trends.length === 0) {
    return (
      <div className="p-6 text-center text-muted-foreground space-y-2">
        <Zap className="w-8 h-8 mx-auto opacity-50" />
        <p>No trending claims right now</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-foreground flex items-center gap-2">
          <Zap className="w-5 h-5 text-yellow-500" />
          Trending Misinformation
        </h3>
        <Link href="/trends" className="text-xs text-accent hover:text-accent/80">
          View All
        </Link>
      </div>

      <div className="space-y-2">
        {trends.map((trend, index) => (
          <div
            key={trend.id}
            className="p-3 glass-card hover:shadow-md transition-all duration-300 group"
          >
            {/* Rank and Verdict */}
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-muted-foreground w-5">#{index + 1}</span>
                <Badge className={`${getVerdictStyles(trend.verdict)} border-0 text-xs`}>
                  {trend.verdict}
                </Badge>
              </div>
              <div className="flex items-center gap-1 text-xs">
                {trend.trend === 'up' && (
                  <TrendingUp className="w-3 h-3 text-red-500" />
                )}
                {trend.trend === 'down' && (
                  <TrendingDown className="w-3 h-3 text-green-500" />
                )}
                <span className={`font-semibold ${
                  trend.trend === 'up' ? 'text-red-600' : trend.trend === 'down' ? 'text-green-600' : 'text-gray-600'
                }`}>
                  {trend.trendPercentage > 0 ? '+' : ''}{trend.trendPercentage}%
                </span>
              </div>
            </div>

            {/* Claim */}
            <p className="text-sm font-medium text-foreground line-clamp-2 group-hover:text-accent transition-smooth mb-2">
              {trend.claim}
            </p>

            {/* Stats */}
            <div className="flex items-center justify-between text-xs">
              <div className="space-x-2 flex items-center">
                <span className="text-muted-foreground">{trend.occurrences.toLocaleString()} mentions</span>
                <span className="text-muted-foreground">•</span>
                <span className="text-muted-foreground">{trend.category}</span>
              </div>
              <Link
                href={`/results?q=${encodeURIComponent(trend.claim)}`}
                className="text-accent hover:text-accent/80 font-medium"
              >
                Check
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// Fallback data
const FALLBACK_TRENDS: Trend[] = [
  {
    id: '1',
    claim: 'New AI model will replace all jobs',
    category: 'Technology',
    occurrences: 1250,
    trend: 'up',
    trendPercentage: 45,
    verdict: 'Misleading',
    lastSeen: new Date().toISOString()
  },
  {
    id: '2',
    claim: 'Microchips in vaccines for tracking',
    category: 'Health',
    occurrences: 890,
    trend: 'down',
    trendPercentage: -22,
    verdict: 'False',
    lastSeen: new Date().toISOString()
  },
  {
    id: '3',
    claim: 'Climate change is a hoax',
    category: 'Science',
    occurrences: 756,
    trend: 'stable',
    trendPercentage: 0,
    verdict: 'False',
    lastSeen: new Date().toISOString()
  },
]
