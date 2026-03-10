'use client'

import React, { Suspense } from 'react'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { ClaimHistoryPanel } from '@/components/ClaimHistoryPanel'
import { SourceCredibilityDashboard } from '@/components/SourceCredibilityDashboard'
import { FloatingAssistantButton } from '@/components/FloatingAssistantButton'

function HistoryContent() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-border/50 backdrop-blur-md bg-white/80 dark:bg-black/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="flex items-center gap-2 text-accent hover:text-accent/80 transition-smooth">
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm font-medium">Back to Home</span>
          </Link>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-12">
          {/* Page Title */}
          <div className="space-y-2">
            <h1 className="text-4xl font-bold text-foreground">Your Fact-Check History</h1>
            <p className="text-muted-foreground">
              Track all the claims you've fact-checked and monitor source credibility over time
            </p>
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Claim History - Main Column */}
            <div className="lg:col-span-2 space-y-6">
              <div className="glass-card p-6">
                <ClaimHistoryPanel showFilters={true} />
              </div>
            </div>

            {/* Source Credibility Sidebar */}
            <div className="space-y-6">
              <div className="glass-card p-6">
                <SourceCredibilityDashboard limit={5} />
              </div>

              {/* Stats Card */}
              <div className="glass-card p-6 space-y-4">
                <h3 className="font-semibold text-foreground">Your Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                    <span className="text-sm text-muted-foreground">Total Checks</span>
                    <span className="text-lg font-bold text-accent">127</span>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                    <span className="text-sm text-muted-foreground">Accuracy Rate</span>
                    <span className="text-lg font-bold text-green-600">89%</span>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                    <span className="text-sm text-muted-foreground">Streak</span>
                    <span className="text-lg font-bold text-accent">12 days</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Assistant */}
      <FloatingAssistantButton />
    </main>
  )
}

export default function HistoryPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-4 border-border border-t-accent animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading history...</p>
        </div>
      </div>
    }>
      <HistoryContent />
    </Suspense>
  )
}
