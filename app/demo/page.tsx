'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import SiriAssistant from '@/components/SiriAssistant';
import { processingManager } from '@/lib/processingManager';
import { FactCheckCard } from '@/components/FactCheckCard';
import { Zap, Mic, Image, Lock, Sparkles, Play } from 'lucide-react';

export default function DemoPage() {
  const [activeDemo, setActiveDemo] = useState<string | null>(null);
  const [demoRunning, setDemoRunning] = useState(false);

  const demoScenarios = [
    {
      id: 'voice',
      name: 'Voice Command',
      icon: Mic,
      description: 'Say "check facts" while browsing to instantly analyze content',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'screenshot',
      name: 'Screenshot Analysis',
      icon: Image,
      description: 'Analyze any article, social media post, or news headline',
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 'scroll-lock',
      name: 'Smart Scroll Lock',
      icon: Lock,
      description: 'Prevents scrolling while AI analyzes content in background',
      color: 'from-red-500 to-orange-500'
    },
    {
      id: 'realtime',
      name: 'Real-Time Analysis',
      icon: Zap,
      description: 'Get instant fact-check results with confidence scores',
      color: 'from-green-500 to-emerald-500'
    }
  ];

  const handleRunDemo = async (demoId: string) => {
    setActiveDemo(demoId);
    setDemoRunning(true);

    // Simulate different demo scenarios
    switch (demoId) {
      case 'voice':
        await simulateVoiceDemo();
        break;
      case 'screenshot':
        await simulateScreenshotDemo();
        break;
      case 'scroll-lock':
        await simulateScrollLockDemo();
        break;
      case 'realtime':
        await simulateRealtimeDemo();
        break;
    }

    setDemoRunning(false);
  };

  const simulateVoiceDemo = async () => {
    await processingManager.startProcessing('voice: check facts about climate change', 'voice');
  };

  const simulateScreenshotDemo = async () => {
    await processingManager.startProcessing('Screenshot of news article captured', 'visual');
  };

  const simulateScrollLockDemo = async () => {
    await processingManager.startProcessing('Analyzing video content frame by frame', 'visual');
  };

  const simulateRealtimeDemo = async () => {
    await processingManager.startProcessing('Performing real-time fact verification', 'text');
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Siri Assistant */}
      <SiriAssistant />

      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-md bg-slate-900/80 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="w-8 h-8 text-blue-400 animate-pulse" />
            <h1 className="text-4xl font-bold text-white">Feature Demo</h1>
          </div>
          <p className="text-white/60">Experience the power of AI-powered fact-checking in real-time</p>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Key Features Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {demoScenarios.map((scenario) => {
            const Icon = scenario.icon;
            const isActive = activeDemo === scenario.id;

            return (
              <Card
                key={scenario.id}
                className={`bg-gradient-to-br ${scenario.color}/10 border transition-all duration-300 overflow-hidden group cursor-pointer ${
                  isActive
                    ? 'border-white/40 shadow-lg shadow-blue-500/20'
                    : 'border-white/10 hover:border-white/30'
                }`}
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-br ${scenario.color} shadow-lg`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    {isActive && <Badge className="bg-blue-500 text-white">Active Demo</Badge>}
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2">{scenario.name}</h3>
                  <p className="text-white/70 text-sm mb-6">{scenario.description}</p>

                  <Button
                    onClick={() => handleRunDemo(scenario.id)}
                    disabled={demoRunning && activeDemo !== scenario.id}
                    className={`w-full ${
                      isActive && demoRunning
                        ? 'bg-red-500 hover:bg-red-600'
                        : 'bg-blue-500 hover:bg-blue-600'
                    } text-white font-semibold transition-all duration-300`}
                  >
                    <Play className="w-4 h-4 mr-2" />
                    {demoRunning && activeDemo === scenario.id ? 'Running...' : 'Try Demo'}
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Feature Breakdown */}
        <Card className="bg-white/5 border border-white/10 mb-12">
          <div className="p-8">
            <h2 className="text-2xl font-bold text-white mb-6">How It Works</h2>
            <div className="space-y-6">
              {[
                {
                  step: 1,
                  title: 'Voice Activation',
                  description: 'Say "check facts" or use the floating Siri button to start analyzing content'
                },
                {
                  step: 2,
                  title: 'Content Capture',
                  description: 'The app captures screenshots or video frames from your current screen'
                },
                {
                  step: 3,
                  title: 'Scroll Lock',
                  description: 'Scrolling is temporarily locked to prevent content changes during analysis'
                },
                {
                  step: 4,
                  title: 'AI Analysis',
                  description: 'Advanced AI models analyze the content for claims and factual accuracy'
                },
                {
                  step: 5,
                  title: 'Results Display',
                  description: 'Get detailed fact-check results with confidence scores and sources'
                },
                {
                  step: 6,
                  title: 'Take Action',
                  description: 'Report misinformation or share results with others'
                }
              ].map((item) => (
                <div key={item.step} className="flex gap-4 pb-6 border-b border-white/10 last:border-0 last:pb-0">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 text-white font-bold text-lg">
                      {item.step}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">{item.title}</h4>
                    <p className="text-white/60 text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Sample Result Card */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">Sample Fact-Check Result</h2>
          <FactCheckCard
            verdict="Mixed"
            confidence={82}
            claim="Recent breakthrough in renewable energy could power 50% of the world by 2030"
            explanation="While there have been significant advances in renewable energy technology, the claim about powering 50% of the world by 2030 is optimistic. Current projections suggest 30-40% is more realistic based on current infrastructure development rates."
          />
        </div>

        {/* API Integration Info */}
        <Card className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20">
          <div className="p-8">
            <h2 className="text-2xl font-bold text-white mb-4">Production Ready APIs</h2>
            <p className="text-white/70 mb-6">
              All features are powered by production-ready API endpoints with placeholders for AI service integration.
            </p>
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              {[
                { name: '/api/voice-command', status: 'Placeholder Ready' },
                { name: '/api/analyze-visual-content', status: 'Placeholder Ready' },
                { name: '/api/fact-check', status: 'Integrated' }
              ].map((api) => (
                <div
                  key={api.name}
                  className="bg-white/5 border border-white/10 rounded-lg p-4"
                >
                  <code className="text-blue-300 text-sm font-mono">{api.name}</code>
                  <div className="mt-2">
                    <Badge className="bg-green-500/20 text-green-300 border-green-500/30 text-xs">
                      {api.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
            <Button className="bg-green-500 hover:bg-green-600 text-white font-semibold w-full">
              View Integration Guide
            </Button>
          </div>
        </Card>
      </div>

      {/* Footer Note */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <p className="text-white/60 text-sm">
            Tip: Open the Siri Assistant (bottom right) and say "check facts" to see the demo in action!
          </p>
        </div>
      </div>
    </main>
  );
}
