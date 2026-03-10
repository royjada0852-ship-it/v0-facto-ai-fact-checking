'use client'

import React, { useState } from 'react'
import { Volume2, Pause, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface VoicePlayerProps {
  onPlay?: () => void
}

export function VoicePlayer({ onPlay }: VoicePlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)

  const handlePlayVoice = () => {
    setIsPlaying(!isPlaying)
    onPlay?.()
    // Placeholder for text-to-speech implementation
    console.log('[API] Playing voice explanation - integrate with TTS service')
  }

  return (
    <div className="flex items-center gap-3 p-4 glass-panel">
      <Volume2 className="w-5 h-5 text-blue-500" />
      <div className="flex-1">
        <p className="text-sm font-medium text-foreground">Listen to Explanation</p>
        <p className="text-xs text-muted-foreground">Audio explanation available</p>
      </div>
      <Button
        onClick={handlePlayVoice}
        variant="outline"
        size="sm"
        className="gap-2"
      >
        {isPlaying ? (
          <>
            <Pause className="w-4 h-4" />
            Pause
          </>
        ) : (
          <>
            <Play className="w-4 h-4" />
            Play
          </>
        )}
      </Button>
    </div>
  )
}
