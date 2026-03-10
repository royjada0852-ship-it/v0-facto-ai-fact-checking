'use client'

import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { NewsCard } from '@/components/NewsCard'
import SiriAssistant from '@/components/SiriAssistant'
import { FloatingAssistantButton } from '@/components/FloatingAssistantButton'
import { TrendWidget } from '@/components/TrendWidget'
import { ClaimHistoryPanel } from '@/components/ClaimHistoryPanel'
import { Search, TrendingUp } from 'lucide-react'
import Link from 'next/link'

interface NewsItem {
  id: string
  title: string
  summary: string
  source: string
  verdict: 'verified' | 'warning' | 'unverified'
  category: string
  image?: string
}

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [news, setNews] = useState<NewsItem[]>([])
  const [loading, setLoading] = useState(true)

  const categories = ['All', 'Politics', 'Technology', 'Science', 'Health', 'Sports', 'World']

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await fetch(`/api/get-news?category=${selectedCategory === 'All' ? 'all' : selectedCategory}`)
        const result = await response.json()
        // Handle new API response format with success flag
        const newsData = result.data?.news || result.news || []
        setNews(newsData)
      } catch (error) {
        console.error('[v0] Error fetching news:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchNews()
  }, [selectedCategory])

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      {/* Siri Assistant */}
      <SiriAssistant />

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-border/50 backdrop-blur-md bg-white/80 dark:bg-black/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                <span className="text-white font-bold text-lg">F</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg text-foreground group-hover:text-accent transition-smooth">
                  Facto
                </span>
                <span className="text-xs text-muted-foreground">Verify before you believe</span>
              </div>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/how-it-works" className="text-sm text-muted-foreground hover:text-accent transition-smooth">
                How It Works
              </Link>
              <Link href="/history" className="text-sm text-muted-foreground hover:text-accent transition-smooth">
                My History
              </Link>
              <Link href="/news" className="text-sm text-muted-foreground hover:text-accent transition-smooth">
                News Feed
              </Link>
              <Button variant="outline" size="sm">
                Sign In
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">
            Verify Information,{' '}
            <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
              Fight Misinformation
            </span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8 text-balance">
            Use AI-powered fact-checking to verify news articles, social media posts, and claims in real-time
          </p>

          {/* Search Bar */}
          <div className="flex items-center gap-2 max-w-2xl mx-auto mb-8">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Paste a link, text claim, or search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 py-3 text-base"
              />
            </div>
            <Button className="bg-accent hover:bg-accent/90 text-white px-6">
              Analyze
            </Button>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
          <span className="text-sm font-semibold text-muted-foreground flex-shrink-0">Categories:</span>
          <div className="flex gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-smooth flex-shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-accent text-white'
                    : 'bg-white dark:bg-gray-900 text-foreground hover:bg-accent/10 border border-border'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* News Feed */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-foreground">Verified News Feed</h2>
                <Link href="/news" className="text-sm text-accent hover:text-accent/80">
                  View All
                </Link>
              </div>
              
              {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[...Array(4)].map((_, idx) => (
                    <div key={idx} className="glass-card h-96 animate-pulse" />
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {news.slice(0, 4).map((item) => (
                    <NewsCard key={item.id} {...item} />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Trending Widget */}
            <div className="glass-card p-6">
              <TrendWidget limit={5} />
            </div>

            {/* History Widget */}
            <div className="glass-card p-6">
              <ClaimHistoryPanel maxItems={3} showFilters={false} />
            </div>
          </div>
        </div>
      </div>

      {/* Floating Assistant Button */}
      <FloatingAssistantButton />
    </main>
  )
}
