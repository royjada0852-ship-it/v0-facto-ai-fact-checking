'use client'

import React, { useState } from 'react'
import { ThumbsUp, ThumbsDown } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface CommunityVotingWidgetProps {
  resultId: string
  onVote?: (vote: 'agree' | 'disagree') => void
}

export function CommunityVotingWidget({ resultId, onVote }: CommunityVotingWidgetProps) {
  const [userVote, setUserVote] = useState<'agree' | 'disagree' | null>(null)
  const [agreeCount, setAgreeCount] = useState(4287)
  const [disagreeCount, setDisagreeCount] = useState(312)

  const handleVote = (vote: 'agree' | 'disagree') => {
    if (userVote === vote) {
      // Remove vote
      setUserVote(null)
      if (vote === 'agree') {
        setAgreeCount(prev => Math.max(0, prev - 1))
      } else {
        setDisagreeCount(prev => Math.max(0, prev - 1))
      }
    } else {
      // Change vote or add new vote
      if (userVote === 'agree') {
        setAgreeCount(prev => Math.max(0, prev - 1))
      } else if (userVote === 'disagree') {
        setDisagreeCount(prev => Math.max(0, prev - 1))
      }

      setUserVote(vote)
      if (vote === 'agree') {
        setAgreeCount(prev => prev + 1)
      } else {
        setDisagreeCount(prev => prev + 1)
      }
    }

    onVote?.(vote)
  }

  const totalVotes = agreeCount + disagreeCount
  const agreePercentage = totalVotes > 0 ? (agreeCount / totalVotes) * 100 : 50

  return (
    <div className="glass-card p-6 space-y-4">
      <div className="text-center space-y-2 border-b border-border/30 pb-4">
        <h3 className="font-semibold text-foreground">Community Consensus</h3>
        <div className="flex items-center justify-center gap-2">
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">
            {Math.round(agreePercentage)}%
          </div>
          <p className="text-sm text-muted-foreground">agree with verdict</p>
        </div>
      </div>

      {/* Consensus Bars */}
      <div className="space-y-2">
        {/* Agree Bar */}
        <div className="space-y-1">
          <div className="flex justify-between items-center">
            <span className="text-xs font-medium text-foreground">Agree</span>
            <span className="text-xs text-muted-foreground">{agreeCount.toLocaleString()}</span>
          </div>
          <div className="relative w-full h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-green-400 to-emerald-500 transition-all duration-500"
              style={{ width: `${agreePercentage}%` }}
            />
          </div>
        </div>

        {/* Disagree Bar */}
        <div className="space-y-1">
          <div className="flex justify-between items-center">
            <span className="text-xs font-medium text-foreground">Disagree</span>
            <span className="text-xs text-muted-foreground">{disagreeCount.toLocaleString()}</span>
          </div>
          <div className="relative w-full h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-red-400 to-red-500 transition-all duration-500"
              style={{ width: `${100 - agreePercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Voting Buttons */}
      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-border/30">
        <Button
          onClick={() => handleVote('agree')}
          variant={userVote === 'agree' ? 'default' : 'outline'}
          className={`gap-2 ${userVote === 'agree' ? 'bg-green-600 hover:bg-green-700 text-white' : ''}`}
        >
          <ThumbsUp className="w-4 h-4" />
          <span className="text-xs">Agree</span>
        </Button>
        <Button
          onClick={() => handleVote('disagree')}
          variant={userVote === 'disagree' ? 'default' : 'outline'}
          className={`gap-2 ${userVote === 'disagree' ? 'bg-red-600 hover:bg-red-700 text-white' : ''}`}
        >
          <ThumbsDown className="w-4 h-4" />
          <span className="text-xs">Disagree</span>
        </Button>
      </div>

      <p className="text-xs text-muted-foreground text-center">
        {totalVotes.toLocaleString()} total votes
      </p>
    </div>
  )
}
