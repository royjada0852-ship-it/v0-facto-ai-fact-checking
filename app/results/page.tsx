'use client'

import React, { useState, useEffect, Suspense } from 'react'
import { Button } from '@/components/ui/button'
import { FactCheckCard } from '@/components/FactCheckCard'
import { SourceList } from '@/components/SourceList'
import { ConfidenceMeter } from '@/components/ConfidenceMeter'
import { VoicePlayer } from '@/components/VoicePlayer'
import { ReportModal } from '@/components/ReportModal'
import { FloatingAssistantButton } from '@/components/FloatingAssistantButton'
import { Share2, Flag, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'

interface FactCheckResult {
  resultId: string
  verdict: 'True' | 'False' | 'Misleading' | 'Unverified'
  confidence: number
  claim: string
  explanation: string
  sources: Array<{
    name: string
    url: string
    verified: boolean
  }>
}

function ResultsContent() {
  const searchParams = useSearchParams()
  const resultId = searchParams.get('id') || '1'
  
  const [result, setResult] = useState<FactCheckResult | null>(null)
  const [loading, setLoading] = useState(true)
  const [reportOpen, setReportOpen] = useState(false)

  useEffect(() => {
    const fetchResult = async () => {
      try {
        // Mock data for demonstration
        const mockResult: FactCheckResult = {
          resultId,
          verdict: 'Misleading',
          confidence: 87,
          claim: 'Consuming organic food eliminates all pesticide exposure',
          explanation: 'While organic food may contain fewer synthetic pesticides, it is not completely pesticide-free. Organic farming still uses certain approved pesticides, and some crops naturally contain compounds that function as pesticides. Additionally, pesticide residues can accumulate in soil from historical use. The claim that organic food completely eliminates pesticide exposure is therefore misleading.',
          sources: [
            { name: 'FDA Food Safety', url: 'https://fda.gov', verified: true },
            { name: 'USDA Organic Standards', url: 'https://usda.gov', verified: true },
            { name: 'Environmental Protection Agency', url: 'https://epa.gov', verified: true },
          ]
        }
        setResult(mockResult)
      } catch (error) {
        console.error('[v0] Error fetching result:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchResult()
  }, [resultId])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-4 border-border border-t-accent animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Analyzing content...</p>
        </div>
      </div>
    )
  }

  if (!result) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Result not found</p>
      </div>
    )
  }

  return (
    <>
      <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
        {/* Header */}
        <header className="sticky top-0 z-30 border-b border-border/50 backdrop-blur-md bg-white/80 dark:bg-black/80">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <Link href="/" className="flex items-center gap-2 text-accent hover:text-accent/80 transition-smooth">
              <ArrowLeft className="w-5 h-5" />
              <span className="text-sm font-medium">Back to Home</span>
            </Link>
          </div>
        </header>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Fact Check Card */}
              <FactCheckCard {...result} />

              {/* Voice Player */}
              <VoicePlayer />

              {/* Source List */}
              <SourceList sources={result.sources} />

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <Button
                  onClick={() => setReportOpen(true)}
                  variant="outline"
                  className="flex-1 gap-2"
                >
                  <Flag className="w-4 h-4" />
                  Report Content
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 gap-2"
                >
                  <Share2 className="w-4 h-4" />
                  Share Result
                </Button>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Confidence Meter */}
              <div className="glass-card p-6 flex flex-col items-center">
                <ConfidenceMeter confidence={result.confidence} size="lg" />
                <p className="text-center text-sm text-muted-foreground mt-4">
                  Based on {result.sources.length} verified sources
                </p>
              </div>

              {/* Quick Stats */}
              <div className="glass-card p-6 space-y-4">
                <h3 className="font-semibold text-foreground">Quick Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Verdict</span>
                    <span className="text-sm font-semibold text-foreground">{result.verdict}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Confidence</span>
                    <span className="text-sm font-semibold text-accent">{result.confidence}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Sources</span>
                    <span className="text-sm font-semibold text-foreground">{result.sources.length}</span>
                  </div>
                </div>
              </div>

              {/* Call to Action */}
              <div className="glass-card p-6 space-y-3 text-center">
                <h4 className="font-semibold text-foreground">Check More Claims</h4>
                <p className="text-sm text-muted-foreground">
                  Use our AI assistant to verify other content you encounter online
                </p>
                <Button className="w-full bg-accent hover:bg-accent/90 text-white">
                  Scan New Content
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Report Modal */}
      <ReportModal open={reportOpen} onOpenChange={setReportOpen} />

      {/* Floating Assistant Button */}
      <FloatingAssistantButton />
    </>
  )
}

export default function Results() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-4 border-border border-t-accent animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    }>
      <ResultsContent />
    </Suspense>
  )
}
