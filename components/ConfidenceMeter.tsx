'use client'

import React from 'react'

interface ConfidenceMeterProps {
  confidence: number
  size?: 'sm' | 'md' | 'lg'
}

export function ConfidenceMeter({ confidence, size = 'md' }: ConfidenceMeterProps) {
  const getColor = (value: number) => {
    if (value >= 80) return 'text-green-500 dark:text-green-400'
    if (value >= 60) return 'text-yellow-500 dark:text-yellow-400'
    if (value >= 40) return 'text-orange-500 dark:text-orange-400'
    return 'text-red-500 dark:text-red-400'
  }

  const sizeClasses = {
    sm: 'w-20 h-20',
    md: 'w-32 h-32',
    lg: 'w-40 h-40'
  }

  const textSizes = {
    sm: 'text-lg',
    md: 'text-3xl',
    lg: 'text-5xl'
  }

  const circumference = 2 * Math.PI * 45
  const offset = circumference - (confidence / 100) * circumference

  return (
    <div className={`relative flex items-center justify-center ${sizeClasses[size]}`}>
      <svg className="w-full h-full transform -rotate-90">
        <circle
          cx="50%"
          cy="50%"
          r="45"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          className="text-gray-300 dark:text-gray-600"
        />
        <circle
          cx="50%"
          cy="50%"
          r="45"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className={`${getColor(confidence)} transition-all duration-500`}
        />
      </svg>
      <div className="absolute text-center">
        <div className={`${textSizes[size]} font-bold ${getColor(confidence)}`}>
          {confidence}%
        </div>
        <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          Confidence
        </div>
      </div>
    </div>
  )
}
