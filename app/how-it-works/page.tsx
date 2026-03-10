'use client'

import React from 'react'
import { Button } from '@/components/ui/button'
import { FloatingAssistantButton } from '@/components/FloatingAssistantButton'
import { ArrowLeft, Check, Brain, Database, Shield } from 'lucide-react'
import Link from 'next/link'

export default function HowItWorks() {
  const steps = [
    {
      number: 1,
      title: 'Submit Content',
      description: 'Paste a link, upload a screenshot, share text, or analyze a video using our intelligent input system.',
      icon: '📝',
      details: ['Multiple input formats supported', 'Real-time content extraction', 'Secure data handling']
    },
    {
      number: 2,
      title: 'AI Analysis',
      description: 'Our advanced AI models analyze the content against multiple fact-checking databases and reliable sources.',
      icon: '🧠',
      details: ['Machine learning models', 'Natural language processing', 'Pattern recognition']
    },
    {
      number: 3,
      title: 'Source Verification',
      description: 'We cross-reference with trusted fact-checking authorities, news organizations, and scientific databases.',
      icon: '📚',
      details: ['Real-time database access', 'Trusted source network', 'Continuous updates']
    },
    {
      number: 4,
      title: 'Results & Explanation',
      description: 'Receive a detailed verdict with confidence score, sources, and AI-generated explanation.',
      icon: '✅',
      details: ['Clear verdicts', 'Confidence metrics', 'Detailed explanations']
    },
  ]

  const features = [
    {
      icon: Brain,
      title: 'AI-Powered',
      description: 'Advanced machine learning models detect misinformation patterns and false claims'
    },
    {
      icon: Database,
      title: 'Comprehensive Database',
      description: 'Access to millions of fact-checked articles and reliable sources'
    },
    {
      icon: Shield,
      title: 'Privacy First',
      description: 'Your data is encrypted and never shared with third parties'
    },
  ]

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

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            How Facto Works
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Our AI-powered verification process breaks down misinformation in seconds
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {steps.map((step, idx) => (
            <div key={idx} className="glass-card p-8">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">{step.icon}</span>
                </div>
                <div>
                  <div className="inline-block px-3 py-1 rounded-full bg-accent/20 text-accent text-sm font-semibold mb-2">
                    Step {step.number}
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{step.title}</h3>
                </div>
              </div>
              <p className="text-muted-foreground mb-4">{step.description}</p>
              <ul className="space-y-2">
                {step.details.map((detail, detailIdx) => (
                  <li key={detailIdx} className="flex items-center gap-2 text-sm text-foreground">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Features Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">
            Why Choose Facto?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, idx) => {
              const Icon = feature.icon
              return (
                <div key={idx} className="glass-card p-6 text-center">
                  <Icon className="w-10 h-10 text-accent mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4 max-w-3xl mx-auto">
            {[
              {
                q: 'How accurate is Facto?',
                a: 'Facto uses state-of-the-art AI models trained on millions of fact-checked articles, achieving over 85% accuracy in detecting misinformation.'
              },
              {
                q: 'What data does Facto collect?',
                a: 'We only collect the content you submit for analysis. We never store personal information and follow strict privacy guidelines.'
              },
              {
                q: 'Can I use Facto for research?',
                a: 'Yes! Our API and bulk analysis features are available for researchers and organizations. Contact us for enterprise solutions.'
              },
              {
                q: 'How often are sources updated?',
                a: 'Our fact-checking database is updated in real-time with new information from trusted sources and fact-checking organizations.'
              },
            ].map((faq, idx) => (
              <div key={idx} className="glass-card p-6">
                <h4 className="font-semibold text-foreground mb-2">{faq.q}</h4>
                <p className="text-muted-foreground text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="glass-card p-8 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Ready to verify content?
          </h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Start using Facto today to detect misinformation and protect yourself from false claims
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button className="bg-accent hover:bg-accent/90 text-white">
              Get Started Now
            </Button>
            <Button variant="outline">
              Learn More
            </Button>
          </div>
        </div>
      </div>

      {/* Floating Assistant Button */}
      <FloatingAssistantButton />
    </main>
  )
}
