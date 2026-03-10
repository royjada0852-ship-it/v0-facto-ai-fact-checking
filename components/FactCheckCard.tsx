'use client'

import React from 'react'
import { CheckCircle, AlertCircle, HelpCircle, XCircle } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

interface FactCheckCardProps {
  verdict: 'True' | 'False' | 'Misleading' | 'Unverified'
  confidence: number
  claim: string
  explanation: string
}

export function FactCheckCard({
  verdict,
  confidence,
  claim,
  explanation,
}: FactCheckCardProps) {
  const getVerdictStyles = (verdict: string) => {
    switch (verdict) {
      case 'True':
        return { bg: 'bg-green-100 dark:bg-green-900/30', text: 'text-green-700 dark:text-green-300', icon: CheckCircle }
      case 'False':
        return { bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-700 dark:text-red-300', icon: XCircle }
      case 'Misleading':
        return { bg: 'bg-yellow-100 dark:bg-yellow-900/30', text: 'text-yellow-700 dark:text-yellow-300', icon: AlertCircle }
      default:
        return { bg: 'bg-gray-100 dark:bg-gray-900/30', text: 'text-gray-700 dark:text-gray-300', icon: HelpCircle }
    }
  }

  const styles = getVerdictStyles(verdict)
  const IconComponent = styles.icon

  return (
    <div className="glass-card p-6 space-y-4 animate-scale-in hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300">
      <div className="flex items-center justify-between">
        <Badge className={`${styles.bg} ${styles.text} border-0 text-base py-1 px-4 flex items-center gap-2 animate-pulse-glow`}>
          <IconComponent className="w-5 h-5 animate-float" />
          {verdict}
        </Badge>
        <div className="text-right">
          <div className="text-2xl font-bold text-accent animate-bounce-soft">{confidence}%</div>
          <div className="text-xs text-muted-foreground">Confidence</div>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">
          Detected Claim
        </h4>
        <p className="text-foreground">{claim}</p>
      </div>

      <div className="border-t border-border/30 pt-4">
        <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">
          AI Explanation
        </h4>
        <p className="text-foreground text-sm leading-relaxed">{explanation}</p>
      </div>
    </div>
  )
}
