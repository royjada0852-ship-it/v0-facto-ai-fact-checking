'use client'

import React from 'react'
import { Link as LinkIcon } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

export interface RelatedCheck {
  id: string
  claim: string
  verdict: 'True' | 'False' | 'Misleading' | 'Unverified'
  confidence: number
}

interface RelatedFactChecksProps {
  items?: RelatedCheck[]
}

export function RelatedFactChecks({ items }: RelatedFactChecksProps) {
  const defaultItems: RelatedCheck[] = [
    {
      id: '1',
      claim: 'Organic farming practices reduce environmental impact',
      verdict: 'True',
      confidence: 88
    },
    {
      id: '2',
      claim: 'Natural pesticides are always safer than synthetic ones',
      verdict: 'False',
      confidence: 92
    },
    {
      id: '3',
      claim: 'All foods labeled organic meet the same standards globally',
      verdict: 'Misleading',
      confidence: 85
    }
  ]

  const relatedItems = items || defaultItems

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

  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-foreground flex items-center gap-2">
        <LinkIcon className="w-5 h-5 text-muted-foreground" />
        Related Fact Checks
      </h3>

      <div className="space-y-3">
        {relatedItems.map((item) => (
          <a
            key={item.id}
            href={`/results?id=${item.id}`}
            className="block p-4 glass-card hover:shadow-md hover:shadow-blue-500/10 transition-all duration-300 group cursor-pointer"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground group-hover:text-accent transition-smooth line-clamp-2">
                  {item.claim}
                </p>
                <div className="flex gap-2 mt-2">
                  <Badge className={`${getVerdictStyles(item.verdict)} border-0 text-xs`}>
                    {item.verdict}
                  </Badge>
                  <span className="text-xs text-muted-foreground font-medium">
                    {item.confidence}% confidence
                  </span>
                </div>
              </div>
              <div className="flex-shrink-0 text-right">
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                  <span className="text-xs font-bold text-foreground">
                    {item.confidence}%
                  </span>
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>

      <p className="text-xs text-muted-foreground text-center">
        View all related fact checks
      </p>
    </div>
  )
}
