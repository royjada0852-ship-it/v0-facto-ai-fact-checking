'use client'

import React, { useState, useEffect } from 'react'
import { Trash2, Calendar, Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'

export interface HistoryClaim {
  id: string
  claim: string
  verdict: 'True' | 'False' | 'Misleading' | 'Unverified'
  confidence: number
  timestamp: string
  resultId: string
}

interface ClaimHistoryPanelProps {
  maxItems?: number
  showFilters?: boolean
}

export function ClaimHistoryPanel({
  maxItems = 5,
  showFilters = true
}: ClaimHistoryPanelProps) {
  const [history, setHistory] = useState<HistoryClaim[]>([])
  const [loading, setLoading] = useState(true)
  const [filterVerdict, setFilterVerdict] = useState<string>('all')

  useEffect(() => {
    // Load from localStorage on client side
    const savedHistory = localStorage.getItem('facto-claim-history')
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory))
    }
    setLoading(false)
  }, [])

  const handleDelete = (id: string) => {
    const updated = history.filter(item => item.id !== id)
    setHistory(updated)
    localStorage.setItem('facto-claim-history', JSON.stringify(updated))
  }

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all history?')) {
      setHistory([])
      localStorage.removeItem('facto-claim-history')
    }
  }

  const filteredHistory = filterVerdict === 'all'
    ? history
    : history.filter(item => item.verdict === filterVerdict)

  const displayedHistory = filteredHistory.slice(0, maxItems)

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

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffTime = Math.abs(now.getTime() - date.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    if (diffDays === 0) {
      const diffHours = Math.ceil(diffTime / (1000 * 60 * 60))
      if (diffHours === 0) return 'Just now'
      return `${diffHours}h ago`
    }
    if (diffDays === 1) return 'Yesterday'
    if (diffDays < 7) return `${diffDays}d ago`
    return date.toLocaleDateString()
  }

  if (loading) {
    return <div className="p-4 text-center text-muted-foreground">Loading history...</div>
  }

  if (history.length === 0) {
    return (
      <div className="p-6 text-center space-y-3">
        <Calendar className="w-8 h-8 text-muted-foreground mx-auto opacity-50" />
        <p className="text-sm text-muted-foreground">No claim history yet</p>
        <p className="text-xs text-muted-foreground">
          Start fact-checking to build your history
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-foreground flex items-center gap-2">
          <Calendar className="w-5 h-5 text-muted-foreground" />
          Claim History
        </h3>
        {history.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClearAll}
            className="text-destructive hover:text-destructive hover:bg-destructive/10"
          >
            Clear All
          </Button>
        )}
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="flex gap-2 flex-wrap">
          <Button
            variant={filterVerdict === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilterVerdict('all')}
          >
            All
          </Button>
          <Button
            variant={filterVerdict === 'True' ? 'default' : 'outline'}
            size="sm"
            className={filterVerdict === 'True' ? 'bg-green-600 hover:bg-green-700' : ''}
            onClick={() => setFilterVerdict('True')}
          >
            True
          </Button>
          <Button
            variant={filterVerdict === 'False' ? 'default' : 'outline'}
            size="sm"
            className={filterVerdict === 'False' ? 'bg-red-600 hover:bg-red-700' : ''}
            onClick={() => setFilterVerdict('False')}
          >
            False
          </Button>
          <Button
            variant={filterVerdict === 'Misleading' ? 'default' : 'outline'}
            size="sm"
            className={filterVerdict === 'Misleading' ? 'bg-yellow-600 hover:bg-yellow-700' : ''}
            onClick={() => setFilterVerdict('Misleading')}
          >
            Misleading
          </Button>
        </div>
      )}

      {/* History List */}
      <div className="space-y-2">
        {displayedHistory.map((item) => (
          <Link
            key={item.id}
            href={`/results?id=${item.resultId}`}
            className="block p-3 glass-card hover:shadow-md transition-all duration-300 group"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground group-hover:text-accent transition-smooth truncate">
                  {item.claim}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <Badge className={`${getVerdictStyles(item.verdict)} border-0 text-xs`}>
                    {item.verdict}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {item.confidence}% confidence
                  </span>
                  <span className="text-xs text-muted-foreground ml-auto">
                    {formatDate(item.timestamp)}
                  </span>
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.preventDefault()
                  handleDelete(item.id)
                }}
                className="flex-shrink-0 p-1 text-muted-foreground hover:text-destructive transition-colors"
                aria-label="Delete"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </Link>
        ))}
      </div>

      {/* Show more link */}
      {filteredHistory.length > maxItems && (
        <Link href="/history" className="text-center block">
          <Button variant="outline" className="w-full">
            View All History ({filteredHistory.length})
          </Button>
        </Link>
      )}
    </div>
  )
}
