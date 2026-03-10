'use client'

import React from 'react'
import { ExternalLink, CheckCircle } from 'lucide-react'

interface Source {
  name: string
  url: string
  verified: boolean
}

interface SourceListProps {
  sources: Source[]
}

export function SourceList({ sources }: SourceListProps) {
  return (
    <div className="space-y-3">
      <h4 className="font-semibold text-foreground">Verified Sources</h4>
      <div className="space-y-2">
        {sources.map((source, idx) => (
          <a
            key={idx}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-3 glass-panel hover:bg-white/20 dark:hover:bg-white/10 transition-smooth cursor-pointer group"
          >
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground group-hover:text-accent transition-smooth truncate">
                {source.name}
              </p>
              <p className="text-xs text-muted-foreground truncate">
                {source.url}
              </p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              {source.verified && (
                <CheckCircle className="w-4 h-4 text-green-500" />
              )}
              <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-smooth" />
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}
