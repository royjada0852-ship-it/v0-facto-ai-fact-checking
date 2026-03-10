'use client'

import React, { useState } from 'react'
import { Zap, X, FileImage, Link2, Video, Type, Camera } from 'lucide-react'
import { ScanPanel } from './ScanPanel'

type QuickActionType = 'screenshot' | 'link' | 'video' | 'text' | null

interface QuickAction {
  id: QuickActionType
  label: string
  icon: typeof FileImage
  description: string
}

const QUICK_ACTIONS: QuickAction[] = [
  {
    id: 'screenshot',
    label: 'Screenshot',
    icon: FileImage,
    description: 'Upload or capture'
  },
  {
    id: 'link',
    label: 'Link',
    icon: Link2,
    description: 'Paste URL'
  },
  {
    id: 'video',
    label: 'Video',
    icon: Video,
    description: 'Analyze video'
  },
  {
    id: 'text',
    label: 'Text',
    icon: Type,
    description: 'Paste claim'
  },
]

export function FloatingAssistantButton() {
  const [expanded, setExpanded] = useState(false)
  const [scanOpen, setScanOpen] = useState(false)
  const [selectedAction, setSelectedAction] = useState<QuickActionType>(null)

  const handleActionClick = (actionId: QuickActionType) => {
    setSelectedAction(actionId)
    setScanOpen(true)
    setExpanded(false)
  }

  const toggleExpanded = () => {
    setExpanded(!expanded)
  }

  return (
    <>
      {/* Quick Actions Menu */}
      {expanded && (
        <div className="fixed bottom-32 right-6 z-40 space-y-2 animate-in fade-in slide-in-from-bottom-4 duration-300">
          {QUICK_ACTIONS.map((action, index) => {
            const ActionIcon = action.icon
            return (
              <button
                key={action.id}
                onClick={() => handleActionClick(action.id)}
                className="flex items-center gap-3 p-3 rounded-full bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 group w-32 md:w-auto"
                style={{
                  animation: expanded ? `slideUp 0.3s ease-out ${index * 0.05}s both` : 'none'
                }}
                aria-label={`${action.label}: ${action.description}`}
              >
                <div className="flex-shrink-0">
                  <ActionIcon className="w-5 h-5 text-accent group-hover:scale-125 transition-transform" />
                </div>
                <div className="hidden md:block text-left">
                  <p className="text-sm font-semibold text-foreground">{action.label}</p>
                  <p className="text-xs text-muted-foreground">{action.description}</p>
                </div>
              </button>
            )
          })}
        </div>
      )}

      {/* Overlay when expanded */}
      {expanded && (
        <div
          className="fixed inset-0 z-30"
          onClick={() => setExpanded(false)}
          aria-hidden="true"
        />
      )}

      {/* Main Floating Button */}
      <button
        onClick={toggleExpanded}
        className={`fixed bottom-6 right-6 z-40 flex items-center justify-center w-16 h-16 rounded-full transition-all duration-300 transform shadow-lg hover:shadow-2xl group ${
          expanded
            ? 'bg-gradient-to-br from-red-500 to-red-600 hover:from-red-600 hover:to-red-700'
            : 'bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700'
        } text-white hover:scale-110`}
        aria-label={expanded ? 'Close menu' : 'Open quick actions menu'}
        aria-expanded={expanded}
      >
        {expanded ? (
          <X className="w-7 h-7" />
        ) : (
          <Zap className="w-7 h-7 group-hover:animate-pulse" />
        )}
      </button>

      {/* Keyboard shortcut hint */}
      {!expanded && (
        <div className="fixed bottom-28 right-6 z-30 bg-gray-900 dark:bg-gray-100 text-white dark:text-black text-xs px-2 py-1 rounded pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
          Click to expand
        </div>
      )}

      {/* Scan Panel */}
      <ScanPanel open={scanOpen} onOpenChange={setScanOpen} selectedAction={selectedAction} />

      <style jsx>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  )
}

export { FloatingAssistantButton }
