'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, CheckCircle, Code, Eye, EyeOff } from 'lucide-react';

interface APIIntegration {
  id: string;
  name: string;
  service: string;
  status: 'configured' | 'placeholder' | 'ready';
  endpoint: string;
  description: string;
  envVariables: string[];
  methods: string[];
  documentation: string;
  examples: string[];
}

const integrations: APIIntegration[] = [
  {
    id: 'voice-ai',
    name: 'Voice Command Processing',
    service: 'Groq / OpenAI / Google Speech',
    status: 'placeholder',
    endpoint: '/api/voice-command',
    description: 'Processes voice commands and converts them to actions. Currently uses Web Speech API locally.',
    envVariables: ['VOICE_AI_API_KEY', 'VOICE_AI_MODEL'],
    methods: ['POST'],
    documentation: 'Sends transcribed voice text to AI service for command understanding.',
    examples: [
      'Request: { transcript: "check facts", source: "voice" }',
      'Response: { command: "check_facts", action: "analyze_screen" }'
    ]
  },
  {
    id: 'visual-analysis',
    name: 'Visual Content Analysis',
    service: 'OpenAI GPT-4V / Claude Vision / Gemini',
    status: 'placeholder',
    endpoint: '/api/analyze-visual-content',
    description: 'Analyzes images and screenshots for factual claims using vision AI models.',
    envVariables: ['VISION_AI_API_KEY', 'VISION_MODEL', 'VISION_API_ENDPOINT'],
    methods: ['POST'],
    documentation: 'Sends base64-encoded images for analysis. Returns claim extraction and fact-checking results.',
    examples: [
      'Request: { imageData: "base64...", contentType: "news" }',
      'Response: { claims: [...], verdict: "true", confidence: 0.92 }'
    ]
  },
  {
    id: 'fact-check',
    name: 'Fact-Check Verification',
    service: 'Existing / Custom Database',
    status: 'placeholder',
    endpoint: '/api/fact-check',
    description: 'Cross-references claims against known fact-checking databases and sources.',
    envVariables: ['FACTCHECK_API_KEY', 'FACTCHECK_DATABASE_URL'],
    methods: ['POST'],
    documentation: 'Receives extracted claims and returns verification status with sources.',
    examples: [
      'Request: { claims: ["claim text"], type: "visual" }',
      'Response: { verdicts: [...], sources: [...], confidence: 0.85 }'
    ]
  },
  {
    id: 'news-api',
    name: 'News Feed API',
    service: 'NewsAPI / Custom',
    status: 'configured',
    endpoint: '/api/get-news',
    description: 'Retrieves news articles with fact-checking metadata.',
    envVariables: ['NEWS_API_KEY'],
    methods: ['GET'],
    documentation: 'Returns categorized news with credibility scores.',
    examples: [
      'Request: GET /api/get-news?category=technology',
      'Response: { news: [...], total: 50, category: "technology" }'
    ]
  },
  {
    id: 'report-api',
    name: 'Content Reporting',
    service: 'Custom Database',
    status: 'configured',
    endpoint: '/api/report-content',
    description: 'Allows users to report misinformation and problematic content.',
    envVariables: ['REPORT_DATABASE_URL', 'MODERATION_EMAIL'],
    methods: ['POST'],
    documentation: 'Accepts reports and sends them to moderation queue.',
    examples: [
      'Request: { contentId: "123", reason: "misinformation", details: "..." }',
      'Response: { reportId: "abc123", status: "submitted" }'
    ]
  }
];

export default function APIIntegrations() {
  const [showKeys, setShowKeys] = useState<Record<string, boolean>>({});

  const toggleShowKey = (id: string) => {
    setShowKeys(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'configured':
        return 'bg-green-500/20 text-green-300 border-green-500/30';
      case 'placeholder':
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
      case 'ready':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      default:
        return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-md bg-slate-900/80 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-4xl font-bold text-white mb-2">API Integrations</h1>
          <p className="text-white/60">Setup and configure external AI services for enhanced fact-checking capabilities</p>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Info Banner */}
        <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 mb-8 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-white font-semibold mb-1">All placeholders are production-ready</h3>
            <p className="text-white/70 text-sm">
              Add your API keys to environment variables (Vars section) and the system will automatically start using them. No code changes needed!
            </p>
          </div>
        </div>

        {/* Integrations Grid */}
        <div className="grid gap-6">
          {integrations.map((api) => (
            <Card
              key={api.id}
              className="bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300"
            >
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-white">{api.name}</h3>
                      <Badge className={getStatusColor(api.status)}>
                        {api.status === 'configured' && (
                          <>
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Configured
                          </>
                        )}
                        {api.status === 'placeholder' && 'Ready for Integration'}
                        {api.status === 'ready' && 'Ready'}
                      </Badge>
                    </div>
                    <p className="text-white/60 text-sm">Service: {api.service}</p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-white/70 mb-6">{api.description}</p>

                {/* Endpoint */}
                <div className="bg-white/5 rounded-lg p-3 mb-6 font-mono text-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-blue-400">POST</span>
                      <span className="text-white/80"> {api.endpoint}</span>
                    </div>
                    <Code className="w-4 h-4 text-white/40" />
                  </div>
                </div>

                {/* Grid Layout for Details */}
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  {/* Environment Variables */}
                  <div>
                    <h4 className="text-white font-semibold text-sm mb-3">Environment Variables</h4>
                    <div className="space-y-2">
                      {api.envVariables.map((env) => (
                        <div key={env} className="bg-white/5 border border-white/10 rounded p-2 flex items-center justify-between">
                          <code className="text-white/70 text-xs font-mono">{env}</code>
                          <button
                            onClick={() => toggleShowKey(env)}
                            className="text-white/40 hover:text-white/70 transition-colors"
                          >
                            {showKeys[env] ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Methods */}
                  <div>
                    <h4 className="text-white font-semibold text-sm mb-3">HTTP Methods</h4>
                    <div className="flex flex-wrap gap-2">
                      {api.methods.map((method) => (
                        <span
                          key={method}
                          className="bg-green-500/20 text-green-300 px-3 py-1 rounded text-xs font-semibold border border-green-500/30"
                        >
                          {method}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Documentation */}
                <div className="bg-white/5 rounded-lg p-4 mb-6">
                  <h4 className="text-white font-semibold text-sm mb-2">How it Works</h4>
                  <p className="text-white/70 text-sm">{api.documentation}</p>
                </div>

                {/* Examples */}
                <div>
                  <h4 className="text-white font-semibold text-sm mb-3">Example Requests/Responses</h4>
                  <div className="space-y-2">
                    {api.examples.map((example, idx) => (
                      <div key={idx} className="bg-black/30 rounded-lg p-3 border border-white/10">
                        <code className="text-white/60 text-xs font-mono break-all">{example}</code>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Integration Status */}
                {api.status === 'placeholder' && (
                  <div className="mt-6 pt-6 border-t border-white/10">
                    <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-3">
                      <p className="text-yellow-300 text-xs">
                        <strong>Next Step:</strong> Add the required environment variables in the Vars section of project settings. The system will automatically use these values.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>

        {/* Setup Guide */}
        <Card className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20 mt-12 p-8">
          <h2 className="text-2xl font-bold text-white mb-4">Quick Setup Guide</h2>
          <ol className="space-y-4 text-white/80">
            <li className="flex gap-4">
              <span className="text-blue-400 font-bold text-lg flex-shrink-0">1.</span>
              <div>
                <p className="font-semibold text-white mb-1">Choose Your AI Services</p>
                <p className="text-sm">Select which AI providers you want to use (OpenAI, Claude, Groq, etc.)</p>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="text-blue-400 font-bold text-lg flex-shrink-0">2.</span>
              <div>
                <p className="font-semibold text-white mb-1">Get API Keys</p>
                <p className="text-sm">Sign up and obtain API keys from your chosen providers</p>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="text-blue-400 font-bold text-lg flex-shrink-0">3.</span>
              <div>
                <p className="font-semibold text-white mb-1">Add to Environment</p>
                <p className="text-sm">Go to Project Settings → Vars and add your API keys</p>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="text-blue-400 font-bold text-lg flex-shrink-0">4.</span>
              <div>
                <p className="font-semibold text-white mb-1">Test Integration</p>
                <p className="text-sm">Use the voice assistant or analyze screen feature to test if everything works</p>
              </div>
            </li>
          </ol>
        </Card>
      </div>
    </main>
  );
}
