'use client'

import React, { useState, useEffect } from 'react'
import { NewsCard } from '@/components/NewsCard'
import { FloatingAssistantButton } from '@/components/FloatingAssistantButton'
import { ArrowLeft } from 'lucide-react'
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

export default function NewsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [news, setNews] = useState<NewsItem[]>([])
  const [loading, setLoading] = useState(true)

  const categories = ['All', 'Politics', 'Technology', 'Science', 'Health', 'Sports', 'World']

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true)
      try {
        const response = await fetch(`/api/get-news?category=${selectedCategory === 'All' ? 'all' : selectedCategory}`)
        const data = await response.json()
        setNews(data.news)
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
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-border/50 backdrop-blur-md bg-white/80 dark:bg-black/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="flex items-center gap-2 text-accent hover:text-accent/80 transition-smooth">
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm font-medium">Back to Home</span>
          </Link>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-2">Verified News Feed</h1>
          <p className="text-lg text-muted-foreground">
            Fact-checked news stories across all categories
          </p>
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

        {/* News Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, idx) => (
              <div key={idx} className="glass-card h-96 animate-pulse" />
            ))}
          </div>
        ) : news.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {news.map((item) => (
              <NewsCard key={item.id} {...item} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              No news available for this category
            </p>
          </div>
        )}
      </div>

      {/* Floating Assistant Button */}
      <FloatingAssistantButton />
    </main>
  )
}
