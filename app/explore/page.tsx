'use client';

import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import SiriAssistant from '@/components/SiriAssistant';
import { processingManager } from '@/lib/processingManager';
import { AlertCircle, Lock, Unlock, TrendingUp } from 'lucide-react';

interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  image?: string;
  source: string;
  date: string;
  category: string;
  credibility: number;
}

export default function ExplorePage() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [isScrollLocked, setIsScrollLocked] = useState(false);

  useEffect(() => {
    // Fetch articles
    const fetchArticles = async () => {
      try {
        const response = await fetch('/api/get-news');
        const data = await response.json();
        setArticles(data.news || []);
      } catch (error) {
        console.error('Error fetching articles:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();

    // Subscribe to processing state changes
    const unsubscribe = processingManager.subscribe((state) => {
      setIsScrollLocked(state.status !== 'idle');
    });

    return () => unsubscribe();
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Siri Assistant */}
      <SiriAssistant />

      {/* Scroll Lock Indicator */}
      {isScrollLocked && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-30 animate-slide-down">
          <div className="bg-red-500/90 backdrop-blur-md border border-red-400/50 rounded-full px-6 py-3 flex items-center gap-2 shadow-lg">
            <Lock className="w-4 h-4 text-white" />
            <span className="text-white text-sm font-semibold">Scroll locked - AI analyzing content</span>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-white/10 backdrop-blur-md bg-slate-900/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Explore News</h1>
              <p className="text-white/60 mt-1">Say "check facts" or scroll while using voice commands</p>
            </div>
            <div className="hidden md:block text-right">
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-4 py-2">
                <TrendingUp className="w-4 h-4 text-blue-400" />
                <span className="text-white/70 text-sm">Real-time fact-checking enabled</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="bg-white/5 border border-white/10 rounded-xl p-6 animate-pulse"
              >
                <div className="h-4 bg-white/20 rounded w-3/4 mb-4" />
                <div className="h-3 bg-white/10 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-6">
            {articles.map((article, index) => (
              <Card
                key={article.id}
                className="bg-gradient-to-br from-white/10 to-white/5 border border-white/20 hover:border-white/40 transition-all duration-300 overflow-hidden group cursor-pointer hover:shadow-lg hover:shadow-blue-500/10 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="p-6">
                  {/* Category & Source */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-blue-400 bg-blue-500/20 px-3 py-1 rounded-full">
                        {article.category}
                      </span>
                      <span className="text-xs text-white/50">{article.source}</span>
                    </div>
                    <span className="text-xs text-white/40">{article.date}</span>
                  </div>

                  {/* Title */}
                  <h2 className="text-xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors">
                    {article.title}
                  </h2>

                  {/* Excerpt */}
                  <p className="text-white/70 mb-4 line-clamp-2">{article.excerpt}</p>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    {/* Credibility Score */}
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all duration-300 ${
                            article.credibility > 0.7
                              ? 'bg-green-500'
                              : article.credibility > 0.4
                              ? 'bg-yellow-500'
                              : 'bg-red-500'
                          }`}
                          style={{ width: `${article.credibility * 100}%` }}
                        />
                      </div>
                      <span className="text-xs text-white/60">
                        {Math.round(article.credibility * 100)}%
                      </span>
                    </div>

                    {/* Action Hint */}
                    <div className="text-xs text-blue-400 font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                      Voice check
                      <svg
                        className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Hover Effect - Glow Border */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-blue-500/20 blur" />
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Floating Info */}
      <div className="fixed bottom-8 left-8 max-w-xs">
        <div className="bg-white/10 border border-white/20 rounded-lg backdrop-blur-md p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-white text-sm font-semibold mb-1">Pro Tip</p>
              <p className="text-white/70 text-xs">
                Use voice commands to instantly fact-check articles while scrolling. The app will analyze the content and show you the results!
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
