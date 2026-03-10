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
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Upload, Link, FileText, Video, Type } from 'lucide-react'
import { useRouter } from 'next/navigation'

interface ScanPanelProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ScanPanel({ open, onOpenChange }: ScanPanelProps) {
  const [scanType, setScanType] = useState<'screenshot' | 'link' | 'video' | 'text' | null>(null)
  const [inputValue, setInputValue] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const router = useRouter()

  const scanOptions = [
    { id: 'screenshot', label: 'Upload Screenshot', icon: Upload, color: 'text-blue-500' },
    { id: 'link', label: 'Paste Link', icon: Link, color: 'text-green-500' },
    { id: 'video', label: 'Analyze Video', icon: Video, color: 'text-purple-500' },
    { id: 'text', label: 'Paste Text', icon: Type, color: 'text-orange-500' },
  ]

  const handleAnalyze = async () => {
    if (!inputValue.trim()) return

    setIsAnalyzing(true)
    try {
      const response = await fetch('/api/fact-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: scanType,
          content: inputValue,
        })
      })

      if (response.ok) {
        const data = await response.json()
        onOpenChange(false)
        router.push(`/results?id=${data.resultId || '1'}`)
      }
    } catch (error) {
      console.error('[API] Analysis error:', error)
    } finally {
      setIsAnalyzing(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Verify Content with Facto</DialogTitle>
          <DialogDescription>
            Choose how you want to analyze the content
          </DialogDescription>
        </DialogHeader>

        {!scanType ? (
          <div className="grid grid-cols-2 gap-3 py-4">
            {scanOptions.map((option) => {
              const Icon = option.icon
              return (
                <button
                  key={option.id}
                  onClick={() => setScanType(option.id as any)}
                  className="p-4 rounded-lg border-2 border-border hover:border-accent hover:bg-accent/5 transition-smooth text-left group"
                >
                  <Icon className={`w-6 h-6 ${option.color} mb-2`} />
                  <p className="font-medium text-foreground text-sm group-hover:text-accent transition-smooth">
                    {option.label}
                  </p>
                </button>
              )
            })}
          </div>
        ) : (
          <div className="space-y-4 py-4">
            <p className="text-sm text-muted-foreground">
              {scanType === 'screenshot' && 'Upload a screenshot of the content you want to verify'}
              {scanType === 'link' && 'Paste the URL of the article or post'}
              {scanType === 'video' && 'Enter the video URL or upload a video file'}
              {scanType === 'text' && 'Paste the text or claim you want to verify'}
            </p>

            {scanType === 'screenshot' || scanType === 'video' ? (
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-accent transition-smooth">
                <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm font-medium text-foreground">
                  Click to upload or drag and drop
                </p>
                <input
                  type="file"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (file) setInputValue(file.name)
                  }}
                />
              </div>
            ) : scanType === 'text' ? (
              <Textarea
                placeholder="Paste the claim or text to verify..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="min-h-24"
              />
            ) : (
              <Input
                type="url"
                placeholder="Paste the URL..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
            )}

            <div className="flex gap-2 justify-end">
              <Button
                variant="outline"
                onClick={() => setScanType(null)}
              >
                Back
              </Button>
              <Button
                onClick={handleAnalyze}
                disabled={!inputValue.trim() || isAnalyzing}
                className="bg-accent hover:bg-accent/90 text-white"
              >
                {isAnalyzing ? 'Analyzing...' : 'Analyze Now'}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
