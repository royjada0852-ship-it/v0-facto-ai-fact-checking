'use client'

import React, { useState, useEffect } from 'react'
import { X, CheckCircle, XCircle, AlertCircle, HelpCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { FactCheckResult } from '@/lib/resultFormatter'
import { getVerdictColor, formatResultForDisplay, getShortVerdict } from '@/lib/resultFormatter'

interface ResultPopupProps {
  result: FactCheckResult
  isVisible: boolean
  onClose: () => void
  duration?: number
  language?: 'en' | 'es' | 'fr' | 'de'
}

const VerdictIcon = ({ verdict }: { verdict: string }) => {
  switch (verdict) {
    case 'TRUE':
      return <CheckCircle className="w-6 h-6 text-green-500" />
    case 'FALSE':
      return <XCircle className="w-6 h-6 text-red-500" />
    case 'MISLEADING':
      return <AlertCircle className="w-6 h-6 text-yellow-500" />
    default:
      return <HelpCircle className="w-6 h-6 text-gray-500" />
  }
}

export function ResultPopup({
  result,
  isVisible,
  onClose,
  duration = 5000,
  language = 'en',
}: ResultPopupProps) {
  const [show, setShow] = useState(isVisible)

  useEffect(() => {
    setShow(isVisible)
    if (isVisible) {
      const timer = setTimeout(() => {
        setShow(false)
        onClose()
      }, duration)
      return () => clearTimeout(timer)
    }
  }, [isVisible, duration, onClose])

  if (!show) return null

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm animate-scale-in"
        onClick={() => {
          setShow(false)
          onClose()
        }}
      />

      {/* Modal */}
      <div className="relative glass-card max-w-md w-full p-6 space-y-4 animate-slide-up shadow-2xl">
        <div className="absolute top-4 right-4">
          <button
            onClick={() => {
              setShow(false)
              onClose()
            }}
            className="p-1 hover:bg-white/20 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Verdict Header */}
        <div className="flex items-center gap-3 pt-2">
          <VerdictIcon verdict={result.verdict} />
          <div className="flex-1">
            <h2 className="text-lg font-bold text-foreground">
              {getShortVerdict(result.verdict as any, language)}
            </h2>
            <p className="text-sm text-muted-foreground">
              Based on {result.sources.length} verified sources
            </p>
          </div>
        </div>

        {/* Confidence Meter */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-foreground">Confidence Level</span>
            <span className="text-lg font-bold text-accent">{result.confidence}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${
                result.confidence >= 80
                  ? 'bg-green-500'
                  : result.confidence >= 50
                    ? 'bg-yellow-500'
                    : 'bg-red-500'
              }`}
              style={{ width: `${result.confidence}%` }}
            />
          </div>
        </div>

        {/* Claim */}
        <div className="bg-white/10 dark:bg-white/5 p-3 rounded-lg border border-white/20 dark:border-white/10">
          <p className="text-sm text-muted-foreground mb-1">Original Claim</p>
          <p className="text-sm font-medium text-foreground">"{result.claim}"</p>
        </div>

        {/* Explanation */}
        {result.explanation && (
          <div className="space-y-1">
            <p className="text-sm font-medium text-foreground">Explanation</p>
            <p className="text-sm text-muted-foreground leading-relaxed">{result.explanation}</p>
          </div>
        )}

        {/* Sources */}
        {result.sources.length > 0 && (
          <div className="space-y-2">
            <p className="text-sm font-medium text-foreground">Verified Sources</p>
            <div className="space-y-1">
              {result.sources.slice(0, 3).map((source, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2 text-xs text-muted-foreground bg-white/5 p-2 rounded"
                >
                  <span className="text-accent font-bold">•</span>
                  <span>{source}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2 pt-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={() => {
              setShow(false)
              onClose()
            }}
          >
            Close
          </Button>
          <Button size="sm" className="flex-1" asChild>
            <a href="/results" onClick={() => setShow(false)}>
              Learn More
            </a>
          </Button>
        </div>
      </div>
    </div>
  )
}
