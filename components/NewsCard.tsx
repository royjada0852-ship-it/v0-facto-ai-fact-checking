'use client'

import React from 'react'
import { CheckCircle, AlertCircle, HelpCircle } from 'lucide-react'
import Link from 'next/link'

interface NewsCardProps {
  id?: string
  title: string
  summary: string
  source: string
  verdict: 'verified' | 'warning' | 'unverified'
  category: string
  image?: string
}

export function NewsCard({
  id = '1',
  title,
  summary,
  source,
  verdict,
  category,
  image,
}: NewsCardProps) {
  const verdictStyles = {
    verified: { icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-500/10' },
    warning: { icon: AlertCircle, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
    unverified: { icon: HelpCircle, color: 'text-gray-500', bg: 'bg-gray-500/10' },
  }

  const style = verdictStyles[verdict]
  const IconComponent = style.icon

  return (
    <Link href={`/results?id=${id}`}>
      <div className="glass-card overflow-hidden hover:glass-panel transition-smooth cursor-pointer group h-full flex flex-col">
        {image && (
          <div className="h-40 w-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 dark:from-blue-500/10 dark:to-purple-500/10 overflow-hidden">
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}
        <div className="p-4 flex-1 flex flex-col">
          <div className="flex items-start justify-between gap-2 mb-2">
            <span className="inline-block px-2 py-1 rounded text-xs font-semibold text-accent bg-accent/10">
              {category}
            </span>
            <IconComponent className={`w-5 h-5 ${style.color} flex-shrink-0`} />
          </div>

          <h3 className="font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-accent transition-smooth">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground mb-3 line-clamp-2 flex-1">
            {summary}
          </p>

          <div className="flex items-center justify-between text-xs text-muted-foreground pt-3 border-t border-border/30">
            <span>{source}</span>
            <span className="capitalize">{verdict}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
