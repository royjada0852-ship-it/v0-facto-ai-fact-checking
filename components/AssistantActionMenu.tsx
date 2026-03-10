'use client'

import React from 'react'
import { FileImage, Link2, Video, Type } from 'lucide-react'

export type ActionType = 'screenshot' | 'link' | 'video' | 'text'

export interface AssistantAction {
  id: ActionType
  label: string
  icon: React.ComponentType<{ className?: string }>
  description: string
  color: string
}

export const ASSISTANT_ACTIONS: AssistantAction[] = [
  {
    id: 'screenshot',
    label: 'Screenshot',
    icon: FileImage,
    description: 'Upload or capture screen',
    color: 'text-blue-600 dark:text-blue-400'
  },
  {
    id: 'link',
    label: 'Link',
    icon: Link2,
    description: 'Paste article or post URL',
    color: 'text-green-600 dark:text-green-400'
  },
  {
    id: 'video',
    label: 'Video',
    icon: Video,
    description: 'Analyze video content',
    color: 'text-purple-600 dark:text-purple-400'
  },
  {
    id: 'text',
    label: 'Text',
    icon: Type,
    description: 'Paste claim or quote',
    color: 'text-orange-600 dark:text-orange-400'
  },
]

interface AssistantActionMenuProps {
  onActionSelect: (action: ActionType) => void
  isExpanded: boolean
}

export function AssistantActionMenu({
  onActionSelect,
  isExpanded
}: AssistantActionMenuProps) {
  if (!isExpanded) return null

  return (
    <div className="fixed bottom-32 right-6 z-40 space-y-2 animate-in fade-in slide-in-from-bottom-4 duration-300">
      {ASSISTANT_ACTIONS.map((action, index) => {
        const ActionIcon = action.icon
        return (
          <button
            key={action.id}
            onClick={() => onActionSelect(action.id)}
            className="flex items-center gap-3 p-3 rounded-full bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 group w-40 md:w-auto hover:bg-gray-50 dark:hover:bg-gray-700"
            style={{
              animation: isExpanded ? `slideUp 0.3s ease-out ${index * 0.05}s both` : 'none'
            }}
            aria-label={`${action.label}: ${action.description}`}
          >
            <div className="flex-shrink-0">
              <ActionIcon className={`w-5 h-5 ${action.color} group-hover:scale-125 transition-transform`} />
            </div>
            <div className="hidden md:block text-left">
              <p className="text-sm font-semibold text-foreground">{action.label}</p>
              <p className="text-xs text-muted-foreground">{action.description}</p>
            </div>
          </button>
        )
      })}
    </div>
  )
}
