'use client'

import React, { useState } from 'react'
import { Zap } from 'lucide-react'
import { ScanPanel } from './ScanPanel'

export function FloatingAssistantButton() {
  const [scanOpen, setScanOpen] = useState(false)

  return (
    <>
      <button
        onClick={() => setScanOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-110 group"
        aria-label="Open scan panel"
      >
        <Zap className="w-7 h-7 group-hover:animate-pulse" />
      </button>
      <ScanPanel open={scanOpen} onOpenChange={setScanOpen} />
    </>
  )
}
