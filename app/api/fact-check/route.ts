import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { type, content } = await request.json()

    // Mock AI fact-checking response
    // TODO: Integrate with actual AI fact-checking model
    const verdicts = ['True', 'False', 'Misleading', 'Unverified'] as const
    const randomVerdict = verdicts[Math.floor(Math.random() * verdicts.length)]
    const confidence = Math.floor(Math.random() * 40) + 60 // 60-100%

    return NextResponse.json({
      resultId: Date.now().toString(),
      verdict: randomVerdict,
      confidence,
      claim: content,
      explanation: `Based on analysis of available sources and fact-checking databases, this claim is categorized as "${randomVerdict}". The verification confidence score is ${confidence}%. Further investigation may be required for complete verification.`,
      sources: [
        { name: 'Reuters', url: 'https://reuters.com', verified: true },
        { name: 'BBC Fact Check', url: 'https://bbc.com/news/reality-check', verified: true },
        { name: 'Snopes', url: 'https://snopes.com', verified: true },
      ]
    })
  } catch (error) {
    console.error('[API] Fact-check error:', error)
    return NextResponse.json(
      { error: 'Failed to analyze content' },
      { status: 500 }
    )
  }
}
