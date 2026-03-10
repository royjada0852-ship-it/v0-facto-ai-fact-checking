import { NextRequest } from 'next/server'
import { successResponse, errorResponse, logError } from '@/lib/api-response'

export interface NewsItem {
  id: string
  title: string
  summary: string
  source: string
  verdict: 'verified' | 'warning' | 'unverified' | 'false'
  category: 'Health' | 'Technology' | 'Science' | 'Politics' | 'World' | 'Business'
  image: string
  url?: string
  published?: string
  credibility?: number
}

export interface NewsResponse {
  news: NewsItem[]
  total: number
  category: string
  page?: number
  pageSize?: number
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const category = searchParams.get('category') || 'all'
    const page = parseInt(searchParams.get('page') || '1', 10)
    const pageSize = parseInt(searchParams.get('pageSize') || '10', 10)

    // Validate pagination parameters
    if (page < 1 || pageSize < 1 || pageSize > 100) {
      return errorResponse(
        'Invalid pagination parameters',
        'INVALID_PAGINATION',
        400
      )
    }

    // Mock news data
    // TODO: Integrate with actual news API (NewsAPI, RSS feeds, etc.)
    const allNews: NewsItem[] = [
      {
        id: '1',
        title: 'New Study Shows Benefits of Regular Exercise',
        summary: 'A comprehensive study involving 10,000 participants demonstrates the positive effects of consistent physical activity on overall health.',
        source: 'Health News Daily',
        verdict: 'verified',
        category: 'Health',
        image: 'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=400&h=300&fit=crop',
        credibility: 92,
        published: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: '2',
        title: 'Tech Giants Announce New AI Partnership',
        summary: 'Major technology companies join forces to develop ethical AI standards and practices across the industry.',
        source: 'Tech Insider',
        verdict: 'verified',
        category: 'Technology',
        image: 'https://images.unsplash.com/photo-1677442d019cecf8937845e71bba82a1be271fedb?w=400&h=300&fit=crop',
        credibility: 88,
        published: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: '3',
        title: 'Climate Report Warns of Accelerating Changes',
        summary: 'International scientists release findings showing increased rates of climate change with significant implications for policy.',
        source: 'Science Weekly',
        verdict: 'verified',
        category: 'Science',
        image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop',
        credibility: 95,
        published: new Date().toISOString()
      },
      {
        id: '4',
        title: 'Misleading Claim About Vaccine Immunity',
        summary: 'Viral social media post makes exaggerated claims about vaccine effectiveness that contradict medical research.',
        source: 'Fact Check Bureau',
        verdict: 'warning',
        category: 'Health',
        image: 'https://images.unsplash.com/photo-1631217267759-e41998857fbf?w=400&h=300&fit=crop',
        credibility: 75,
        published: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: '5',
        title: 'Political Statement Requires Verification',
        summary: 'Recent political claim lacks sufficient evidence and requires further fact-checking by independent sources.',
        source: 'Political Fact Check',
        verdict: 'unverified',
        category: 'Politics',
        image: 'https://images.unsplash.com/photo-1575505586569-646b2ca898fc?w=400&h=300&fit=crop',
        credibility: 65,
        published: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: '6',
        title: 'Economic Data Shows Growth Trends',
        summary: 'Latest quarterly reports indicate steady economic growth across multiple sectors.',
        source: 'Business Today',
        verdict: 'verified',
        category: 'Business',
        image: 'https://images.unsplash.com/photo-1460925895917-adf4e565db18?w=400&h=300&fit=crop',
        credibility: 89,
        published: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
      },
    ]

    // Filter by category
    const filteredNews = category === 'all' 
      ? allNews 
      : allNews.filter(item => item.category === category)

    // Apply pagination
    const startIndex = (page - 1) * pageSize
    const endIndex = startIndex + pageSize
    const paginatedNews = filteredNews.slice(startIndex, endIndex)

    const response: NewsResponse = {
      news: paginatedNews,
      total: filteredNews.length,
      category,
      page,
      pageSize
    }

    return successResponse(response, 'News articles retrieved', 200)
  } catch (error) {
    logError('Get-news API', error)
    return errorResponse(
      'Failed to retrieve news',
      'NEWS_RETRIEVAL_FAILED',
      500
    )
  }
}
