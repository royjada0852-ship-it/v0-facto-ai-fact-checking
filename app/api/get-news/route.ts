import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const category = searchParams.get('category') || 'all'

  // Mock news data
  // TODO: Integrate with actual news API
  const allNews = [
    {
      id: '1',
      title: 'New Study Shows Benefits of Regular Exercise',
      summary: 'A comprehensive study involving 10,000 participants demonstrates the positive effects of consistent physical activity on overall health.',
      source: 'Health News Daily',
      verdict: 'verified' as const,
      category: 'Health',
      image: 'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=400&h=300&fit=crop'
    },
    {
      id: '2',
      title: 'Tech Giants Announce New AI Partnership',
      summary: 'Major technology companies join forces to develop ethical AI standards and practices across the industry.',
      source: 'Tech Insider',
      verdict: 'verified' as const,
      category: 'Technology',
      image: 'https://images.unsplash.com/photo-1677442d019cecf8937845e71bba82a1be271fedb?w=400&h=300&fit=crop'
    },
    {
      id: '3',
      title: 'Climate Report Warns of Accelerating Changes',
      summary: 'International scientists release findings showing increased rates of climate change with significant implications for policy.',
      source: 'Science Weekly',
      verdict: 'verified' as const,
      category: 'Science',
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop'
    },
    {
      id: '4',
      title: 'Misleading Claim About Vaccine Immunity',
      summary: 'Viral social media post makes exaggerated claims about vaccine effectiveness that contradict medical research.',
      source: 'Fact Check Bureau',
      verdict: 'warning' as const,
      category: 'Health',
      image: 'https://images.unsplash.com/photo-1631217267759-e41998857fbf?w=400&h=300&fit=crop'
    },
    {
      id: '5',
      title: 'Political Statement Requires Verification',
      summary: 'Recent political claim lacks sufficient evidence and requires further fact-checking by independent sources.',
      source: 'Political Fact Check',
      verdict: 'unverified' as const,
      category: 'Politics',
      image: 'https://images.unsplash.com/photo-1575505586569-646b2ca898fc?w=400&h=300&fit=crop'
    },
    {
      id: '6',
      title: 'Economic Data Shows Growth Trends',
      summary: 'Latest quarterly reports indicate steady economic growth across multiple sectors.',
      source: 'Business Today',
      verdict: 'verified' as const,
      category: 'World',
      image: 'https://images.unsplash.com/photo-1460925895917-adf4e565db18?w=400&h=300&fit=crop'
    },
  ]

  const filteredNews = category === 'all' 
    ? allNews 
    : allNews.filter(item => item.category === category)

  return NextResponse.json({
    news: filteredNews,
    total: filteredNews.length,
    category
  })
}
