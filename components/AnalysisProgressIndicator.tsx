'use client'

import React, { useEffect, useState } from 'react'
import { CheckCircle2, Circle, Loader2 } from 'lucide-react'

export interface ProcessingStep {
  id: string
  label: string
  completed: boolean
  current: boolean
}

interface AnalysisProgressIndicatorProps {
  steps: string[]
  currentStep: number
  isComplete: boolean
}

export function AnalysisProgressIndicator({
  steps,
  currentStep,
  isComplete
}: AnalysisProgressIndicatorProps) {
  const [displayedSteps, setDisplayedSteps] = useState<ProcessingStep[]>([])

  useEffect(() => {
    setDisplayedSteps(
      steps.map((label, index) => ({
        id: `step-${index}`,
        label,
        completed: index < currentStep,
        current: index === currentStep
      }))
    )
  }, [steps, currentStep])

  const progressPercentage = (currentStep / Math.max(steps.length - 1, 1)) * 100

  return (
    <div className="w-full space-y-6">
      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-sm font-semibold text-foreground">
            {isComplete ? 'Analysis Complete' : 'Analyzing...'}
          </h3>
          <span className="text-xs text-muted-foreground">
            {currentStep + 1} of {steps.length}
          </span>
        </div>
        <div className="relative w-full h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500 ease-out"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Steps List */}
      <div className="space-y-3">
        {displayedSteps.map((step, index) => (
          <div key={step.id} className="flex items-start gap-3">
            <div className="pt-0.5 flex-shrink-0">
              {step.completed ? (
                <CheckCircle2 className="w-5 h-5 text-green-500" />
              ) : step.current ? (
                <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />
              ) : (
                <Circle className="w-5 h-5 text-muted-foreground" />
              )}
            </div>
            <div className="flex-1">
              <p
                className={`text-sm font-medium transition-colors ${
                  step.completed
                    ? 'text-green-600'
                    : step.current
                    ? 'text-blue-600 font-semibold'
                    : 'text-muted-foreground'
                }`}
              >
                {step.label}
              </p>
              {step.current && (
                <p className="text-xs text-muted-foreground mt-0.5">
                  Processing...
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Completion Message */}
      {isComplete && (
        <div className="p-3 rounded-lg bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900">
          <p className="text-sm text-green-700 dark:text-green-400 font-medium">
            ✓ All steps completed successfully
          </p>
        </div>
      )}
    </div>
  )
}
