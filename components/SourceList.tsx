'use client'

import React from 'react'
import { ExternalLink, CheckCircle, Star } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

export interface EnhancedSource {
  name: string
  url: string
  verified: boolean
  credibility?: number // 0-100
}

interface SourceListProps {
  sources: EnhancedSource[]
}

export function SourceList({ sources }: SourceListProps) {
  const getCredibilityBadge = (credibility?: number) => {
    const score = credibility || 85
    if (score >= 90) return { text: 'Highly Trusted', color: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300' }
    if (score >= 75) return { text: 'Trusted', color: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300' }
    if (score >= 60) return { text: 'Moderately Trusted', color: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300' }
    return { text: 'Limited Trust', color: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300' }
  }

  return (
    <div className="space-y-4">
      <h4 className="font-semibold text-foreground text-lg">Verified Sources</h4>
      <div className="space-y-3">
        {sources.map((source, idx) => {
          const credibilityBadge = getCredibilityBadge(source.credibility)
          return (
            <a
              key={idx}
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-4 glass-card hover:shadow-md hover:shadow-blue-500/10 transition-all duration-300 group"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-foreground group-hover:text-accent transition-smooth truncate">
                      {source.name}
                    </p>
                    {source.verified && (
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground truncate mt-1">
                    {source.url}
                  </p>
                  <div className="flex gap-2 mt-2">
                    <Badge className={`${credibilityBadge.color} border-0 text-xs`}>
                      {credibilityBadge.text}
                    </Badge>
                    {source.credibility && (
                      <span className="text-xs font-medium text-muted-foreground flex items-center gap-1">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        {source.credibility}%
                      </span>
                    )}
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-smooth flex-shrink-0 mt-1" />
              </div>
            </a>
          )
        })}
      </div>
    </div>
  )
}
