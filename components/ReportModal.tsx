'use client'

import React, { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Flag } from 'lucide-react'

interface ReportModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ReportModal({ open, onOpenChange }: ReportModalProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async () => {
    if (!selectedOption) return

    setIsSubmitting(true)
    try {
      // Placeholder API call
      const response = await fetch('/api/report-content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reportType: selectedOption })
      })
      
      if (response.ok) {
        console.log('[API] Content reported successfully')
        onOpenChange(false)
        setSelectedOption(null)
      }
    } catch (error) {
      console.error('[API] Report submission error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Flag className="w-5 h-5 text-red-500" />
            Report Content
          </DialogTitle>
          <DialogDescription>
            Help us improve by reporting inaccurate or misleading content
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 py-4">
          {[
            { id: 'platform', label: 'Report to Platform', description: 'Notify the social media platform' },
            { id: 'authorities', label: 'Report to Authorities', description: 'Submit to fact-checking authorities' },
          ].map((option) => (
            <button
              key={option.id}
              onClick={() => setSelectedOption(option.id)}
              className={`w-full p-3 rounded-lg border-2 text-left transition-smooth ${
                selectedOption === option.id
                  ? 'border-accent bg-accent/10 dark:bg-accent/20'
                  : 'border-border hover:border-accent/50'
              }`}
            >
              <p className="font-medium text-foreground">{option.label}</p>
              <p className="text-sm text-muted-foreground">{option.description}</p>
            </button>
          ))}
        </div>

        <div className="flex gap-2 justify-end">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={!selectedOption || isSubmitting}
            className="bg-red-500 hover:bg-red-600 text-white"
          >
            {isSubmitting ? 'Reporting...' : 'Report'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
