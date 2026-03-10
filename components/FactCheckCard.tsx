'use client'

import React from 'react'
import { CheckCircle, AlertCircle, HelpCircle, XCircle, Copy, Check } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { useState } from 'react'

interface FactCheckCardProps {
  verdict: 'True' | 'False' | 'Misleading' | 'Unverified'
  confidence: number
  claim: string
  explanation: string
  resultId?: string
}

export function FactCheckCard({
  verdict,
  confidence,
  claim,
  explanation,
  resultId
}: FactCheckCardProps) {
  const [copied, setCopied] = useState(false)

  const getVerdictStyles = (verdict: string) => {
    switch (verdict) {
      case 'True':
        return {
          bg: 'bg-green-100 dark:bg-green-900/30',
          text: 'text-green-700 dark:text-green-300',
          borderGradient: 'border-green-300 dark:border-green-800',
          icon: CheckCircle,
          accentBg: 'bg-green-500/10'
        }
      case 'False':
        return {
          bg: 'bg-red-100 dark:bg-red-900/30',
          text: 'text-red-700 dark:text-red-300',
          borderGradient: 'border-red-300 dark:border-red-800',
          icon: XCircle,
          accentBg: 'bg-red-500/10'
        }
      case 'Misleading':
        return {
          bg: 'bg-yellow-100 dark:bg-yellow-900/30',
          text: 'text-yellow-700 dark:text-yellow-300',
          borderGradient: 'border-yellow-300 dark:border-yellow-800',
          icon: AlertCircle,
          accentBg: 'bg-yellow-500/10'
        }
      default:
        return {
          bg: 'bg-gray-100 dark:bg-gray-900/30',
          text: 'text-gray-700 dark:text-gray-300',
          borderGradient: 'border-gray-300 dark:border-gray-800',
          icon: HelpCircle,
          accentBg: 'bg-gray-500/10'
        }
    }
  }

  const styles = getVerdictStyles(verdict)
  const IconComponent = styles.icon

  const handleCopyClaim = () => {
    navigator.clipboard.writeText(claim)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const getConfidenceDescription = (confidence: number): string => {
    if (confidence >= 90) return 'Very High'
    if (confidence >= 75) return 'High'
    if (confidence >= 60) return 'Moderate'
    if (confidence >= 45) return 'Low'
    return 'Very Low'
  }

  return (
    <div className={`glass-card p-8 space-y-6 animate-scale-in hover:shadow-lg ${styles.accentBg} transition-all duration-300 border-2 ${styles.borderGradient}`}>
      {/* Verdict Header */}
      <div className="flex items-center justify-between">
        <Badge className={`${styles.bg} ${styles.text} border-0 text-lg py-2 px-6 flex items-center gap-2 shadow-md`}>
          <IconComponent className="w-6 h-6" />
          <span className="font-semibold">{verdict}</span>
        </Badge>
        <div className="text-right">
          <div className="text-4xl font-bold text-accent">{confidence}%</div>
          <div className="text-xs text-muted-foreground font-medium mt-1">
            {getConfidenceDescription(confidence)} Confidence
          </div>
        </div>
      </div>

      {/* Claim Section */}
      <div className="space-y-2 p-4 rounded-lg bg-muted/40">
        <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Analyzed Claim
        </h4>
        <p className="text-foreground text-lg leading-relaxed font-medium">{claim}</p>
        <button
          onClick={handleCopyClaim}
          className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors mt-2"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" />
              Copied
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              Copy claim
            </>
          )}
        </button>
      </div>

      {/* Explanation Section */}
      <div className="border-t border-border/30 pt-6">
        <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          AI Analysis & Explanation
        </h4>
        <p className="text-foreground text-sm leading-relaxed text-pretty">
          {explanation}
        </p>
      </div>

      {/* Verdict Details */}
      <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border/30">
        <div className="p-3 rounded-lg bg-muted/50 text-center">
          <p className="text-xs text-muted-foreground">Verdict Type</p>
          <p className="text-sm font-semibold text-foreground mt-1">{verdict}</p>
        </div>
        <div className="p-3 rounded-lg bg-muted/50 text-center">
          <p className="text-xs text-muted-foreground">Confidence Level</p>
          <p className="text-sm font-semibold text-foreground mt-1">
            {getConfidenceDescription(confidence)}
          </p>
        </div>
        <div className="p-3 rounded-lg bg-muted/50 text-center">
          <p className="text-xs text-muted-foreground">Status</p>
          <p className="text-sm font-semibold text-foreground mt-1">Verified</p>
        </div>
      </div>
    </div>
  )
}
