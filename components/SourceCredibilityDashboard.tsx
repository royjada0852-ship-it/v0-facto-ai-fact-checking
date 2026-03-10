'use client'

import React, { useState } from 'react'
import { TrendingUp, TrendingDown, Star, AlertCircle } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

export interface SourceStats {
  name: string
  url: string
  credibility: number
  accuracy: number
  biasRisk: 'low' | 'medium' | 'high'
  checksPerformed: number
  trend: 'up' | 'down' | 'stable'
  trendPercentage: number
}

interface SourceCredibilityDashboardProps {
  limit?: number
}

export function SourceCredibilityDashboard({
  limit = 10
}: SourceCredibilityDashboardProps) {
  const [sortBy, setSortBy] = useState<'credibility' | 'accuracy' | 'checks'>('credibility')

  // Mock data - would come from API in production
  const sources: SourceStats[] = [
    {
      name: 'Reuters',
      url: 'reuters.com',
      credibility: 98,
      accuracy: 96,
      biasRisk: 'low',
      checksPerformed: 1240,
      trend: 'up',
      trendPercentage: 5
    },
    {
      name: 'BBC News',
      url: 'bbc.com/news',
      credibility: 96,
      accuracy: 94,
      biasRisk: 'low',
      checksPerformed: 980,
      trend: 'up',
      trendPercentage: 3
    },
    {
      name: 'Associated Press',
      url: 'apnews.com',
      credibility: 95,
      accuracy: 93,
      biasRisk: 'low',
      checksPerformed: 1150,
      trend: 'stable',
      trendPercentage: 0
    },
    {
      name: 'NPR',
      url: 'npr.org',
      credibility: 94,
      accuracy: 92,
      biasRisk: 'low',
      checksPerformed: 650,
      trend: 'down',
      trendPercentage: -2
    },
    {
      name: 'The Guardian',
      url: 'theguardian.com',
      credibility: 90,
      accuracy: 88,
      biasRisk: 'medium',
      checksPerformed: 520,
      trend: 'up',
      trendPercentage: 4
    },
    {
      name: 'CNN',
      url: 'cnn.com',
      credibility: 82,
      accuracy: 80,
      biasRisk: 'medium',
      checksPerformed: 450,
      trend: 'down',
      trendPercentage: -3
    },
    {
      name: 'Fox News',
      url: 'foxnews.com',
      credibility: 75,
      accuracy: 72,
      biasRisk: 'high',
      checksPerformed: 380,
      trend: 'down',
      trendPercentage: -5
    },
    {
      name: 'MSNBC',
      url: 'msnbc.com',
      credibility: 78,
      accuracy: 76,
      biasRisk: 'high',
      checksPerformed: 320,
      trend: 'up',
      trendPercentage: 2
    },
  ]

  const sortedSources = [...sources].sort((a, b) => {
    switch (sortBy) {
      case 'accuracy':
        return b.accuracy - a.accuracy
      case 'checks':
        return b.checksPerformed - a.checksPerformed
      default:
        return b.credibility - a.credibility
    }
  }).slice(0, limit)

  const getBiasRiskColor = (risk: string) => {
    switch (risk) {
      case 'low':
        return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
      case 'medium':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300'
      case 'high':
        return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300'
      default:
        return 'bg-gray-100 dark:bg-gray-900/30'
    }
  }

  const getCredibilityColor = (score: number) => {
    if (score >= 90) return 'from-green-400 to-emerald-500'
    if (score >= 75) return 'from-emerald-400 to-teal-500'
    if (score >= 60) return 'from-yellow-400 to-amber-500'
    return 'from-orange-400 to-red-500'
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-foreground">Source Credibility Ratings</h3>
        <div className="flex gap-2">
          <button
            onClick={() => setSortBy('credibility')}
            className={`px-3 py-1 text-xs rounded-full transition-all ${
              sortBy === 'credibility'
                ? 'bg-accent text-white'
                : 'bg-muted text-muted-foreground hover:bg-muted-foreground/20'
            }`}
          >
            Credibility
          </button>
          <button
            onClick={() => setSortBy('accuracy')}
            className={`px-3 py-1 text-xs rounded-full transition-all ${
              sortBy === 'accuracy'
                ? 'bg-accent text-white'
                : 'bg-muted text-muted-foreground hover:bg-muted-foreground/20'
            }`}
          >
            Accuracy
          </button>
          <button
            onClick={() => setSortBy('checks')}
            className={`px-3 py-1 text-xs rounded-full transition-all ${
              sortBy === 'checks'
                ? 'bg-accent text-white'
                : 'bg-muted text-muted-foreground hover:bg-muted-foreground/20'
            }`}
          >
            Verified
          </button>
        </div>
      </div>

      {/* Sources List */}
      <div className="space-y-2">
        {sortedSources.map((source) => (
          <div key={source.name} className="p-4 glass-card space-y-3">
            {/* Source Header */}
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <a
                  href={`https://${source.url}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-foreground hover:text-accent transition-smooth"
                >
                  {source.name}
                </a>
                <p className="text-xs text-muted-foreground">{source.url}</p>
              </div>
              <div className="flex items-center gap-1">
                {source.trend === 'up' && (
                  <TrendingUp className="w-4 h-4 text-green-500" />
                )}
                {source.trend === 'down' && (
                  <TrendingDown className="w-4 h-4 text-red-500" />
                )}
                <span className={`text-xs font-medium ${
                  source.trend === 'up' ? 'text-green-600' : source.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                }`}>
                  {source.trendPercentage > 0 ? '+' : ''}{source.trendPercentage}%
                </span>
              </div>
            </div>

            {/* Credibility Bar */}
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <span className="text-xs text-muted-foreground">Credibility Score</span>
                <span className="text-sm font-bold text-accent">{source.credibility}%</span>
              </div>
              <div className="relative w-full h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${getCredibilityColor(source.credibility)} transition-all duration-500`}
                  style={{ width: `${source.credibility}%` }}
                />
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-2">
              <div className="p-2 rounded-lg bg-muted/50 text-center">
                <p className="text-xs text-muted-foreground">Accuracy</p>
                <p className="text-sm font-semibold text-foreground">{source.accuracy}%</p>
              </div>
              <div className="p-2 rounded-lg bg-muted/50 text-center">
                <p className="text-xs text-muted-foreground">Bias Risk</p>
                <Badge className={`${getBiasRiskColor(source.biasRisk)} border-0 text-xs justify-center w-full mt-1`}>
                  {source.biasRisk}
                </Badge>
              </div>
              <div className="p-2 rounded-lg bg-muted/50 text-center">
                <p className="text-xs text-muted-foreground">Checks</p>
                <p className="text-sm font-semibold text-foreground">{source.checksPerformed}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Note */}
      <p className="text-xs text-muted-foreground text-center p-3 bg-muted/30 rounded-lg">
        Credibility scores are based on fact-checking accuracy, bias analysis, and community verification
      </p>
    </div>
  )
}
