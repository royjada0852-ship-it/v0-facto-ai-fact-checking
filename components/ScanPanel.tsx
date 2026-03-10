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
import { Upload, Link, FileText, Video, Type, AlertCircle } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { AnalysisProgressIndicator } from './AnalysisProgressIndicator'

interface ScanPanelProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  selectedAction?: 'screenshot' | 'link' | 'video' | 'text' | null
}

interface AnalysisError {
  message: string
  code?: string
}

export function ScanPanel({ open, onOpenChange, selectedAction }: ScanPanelProps) {
  const [scanType, setScanType] = useState<'screenshot' | 'link' | 'video' | 'text' | null>(selectedAction || null)
  const [inputValue, setInputValue] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [error, setError] = useState<AnalysisError | null>(null)
  const router = useRouter()

  const analysisSteps = [
    'Validating input',
    'Extracting content',
    'Cross-referencing sources',
    'Analyzing credibility',
    'Generating verdict'
  ]

  const scanOptions = [
    { id: 'screenshot', label: 'Upload Screenshot', icon: Upload, color: 'text-blue-500' },
    { id: 'link', label: 'Paste Link', icon: Link, color: 'text-green-500' },
    { id: 'video', label: 'Analyze Video', icon: Video, color: 'text-purple-500' },
    { id: 'text', label: 'Paste Text', icon: Type, color: 'text-orange-500' },
  ]

  const handleAnalyze = async () => {
    if (!inputValue.trim()) {
      setError({ message: 'Please enter content to analyze', code: 'EMPTY_INPUT' })
      return
    }

    setIsAnalyzing(true)
    setError(null)
    setCurrentStep(0)

    try {
      // Simulate step progression
      const stepInterval = setInterval(() => {
        setCurrentStep(prev => {
          if (prev < analysisSteps.length - 1) {
            return prev + 1
          }
          clearInterval(stepInterval)
          return prev
        })
      }, 800)

      const response = await fetch('/api/fact-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: scanType,
          content: inputValue,
        })
      })

      clearInterval(stepInterval)

      if (!response.ok) {
        const errorData = await response.json()
        setError({
          message: errorData.error || 'Failed to analyze content',
          code: errorData.code
        })
        setIsAnalyzing(false)
        return
      }

      const data = await response.json()
      onOpenChange(false)
      // Use the new API response format
      const resultId = data.data?.resultId || data.resultId || '1'
      router.push(`/results?id=${resultId}`)
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred'
      console.error('[API] Analysis error:', error)
      setError({
        message: errorMessage,
        code: 'NETWORK_ERROR'
      })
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
            {isAnalyzing ? (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Analyzing your content...
                </p>
                <AnalysisProgressIndicator
                  steps={analysisSteps}
                  currentStep={currentStep}
                  isComplete={currentStep === analysisSteps.length - 1}
                />
              </div>
            ) : (
              <>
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
                    onChange={(e) => {
                      setInputValue(e.target.value)
                      setError(null)
                    }}
                    className="min-h-24"
                  />
                ) : (
                  <Input
                    type="url"
                    placeholder="Paste the URL..."
                    value={inputValue}
                    onChange={(e) => {
                      setInputValue(e.target.value)
                      setError(null)
                    }}
                  />
                )}

                {error && (
                  <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900 flex gap-2">
                    <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-red-800 dark:text-red-300">
                        {error.message}
                      </p>
                      {error.code === 'NETWORK_ERROR' && (
                        <p className="text-xs text-red-700 dark:text-red-400 mt-1">
                          Please check your connection and try again.
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </>
            )}

            {!isAnalyzing && (
              <div className="flex gap-2 justify-end">
                <Button
                  variant="outline"
                  onClick={() => {
                    setScanType(null)
                    setError(null)
                  }}
                  disabled={isAnalyzing}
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
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
