'use client';

import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Image, Link2, Video, Type, X, Loader, CheckCircle, AlertCircle, Settings } from 'lucide-react';
import { FactoVoiceRecognition } from '@/lib/voiceRecognition';
import { ScreenCaptureManager } from '@/lib/screenCapture';
import { processingManager, type ProcessingState } from '@/lib/processingManager';
import { ResultPopup } from '@/components/ResultPopup';
import { UserSettings } from '@/components/UserSettings';
import { getPreferences } from '@/lib/userPreferences';
import { speakResult, stopSpeaking } from '@/lib/voiceResult';
import { FactCheckResult } from '@/lib/resultFormatter';

export default function SiriAssistant() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceText, setVoiceText] = useState('');
  const [processingState, setProcessingState] = useState<ProcessingState>({
    status: 'idle',
    progress: 0,
    currentStep: ''
  });
  const [showResult, setShowResult] = useState(false);
  const [resultData, setResultData] = useState<FactCheckResult | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const [voiceRecognition] = React.useState(() =>
    new FactoVoiceRecognition({
      onStart: () => setIsListening(true),
      onResult: (transcript) => {
        setVoiceText(transcript);
        handleVoiceCommand(transcript);
      },
      onError: (error) => {
        console.error('Voice error:', error);
        setIsListening(false);
      },
      onEnd: () => setIsListening(false)
    })
  );

  const screenCapture = React.useRef(new ScreenCaptureManager());

  useEffect(() => {
    const unsubscribe = processingManager.subscribe((state) => {
      setProcessingState(state);
      
      // Handle completion
      if (state.status === 'complete' && state.result) {
        setResultData(state.result);
        setShowResult(true);
        
        // Auto-read results if enabled
        const prefs = getPreferences();
        if (prefs.autoReadResults && (prefs.outputMode === 'voice' || prefs.outputMode === 'both')) {
          const speechOptions = {
            rate: prefs.voiceSpeed === 'slow' ? 0.7 : prefs.voiceSpeed === 'fast' ? 1.3 : 1.0,
            pitch: prefs.voiceGender === 'male' ? 0.8 : 1.2,
            volume: 1.0,
            voiceGender: prefs.voiceGender,
            language: {
              en: 'en-US',
              es: 'es-ES',
              fr: 'fr-FR',
              de: 'de-DE',
            }[prefs.resultLanguage],
          };
          
          setIsSpeaking(true);
          speakResult(state.result, speechOptions, undefined, () => setIsSpeaking(false), (error) => {
            console.error('Speech error:', error);
            setIsSpeaking(false);
          });
        }
      }
    });
    return () => unsubscribe();
  }, []);

  const handleVoiceCommand = async (transcript: string) => {
    const lowerText = transcript.toLowerCase();

    if (lowerText.includes('check') || lowerText.includes('fact') || lowerText.includes('verify')) {
      await startScreenAnalysis();
    }
  };

  const startScreenAnalysis = async () => {
    try {
      // Try to capture screenshot first
      const screenshot = await screenCapture.current.captureScreenshot();
      
      if (screenshot) {
        await processingManager.startProcessing(screenshot, 'visual');
      } else {
        // Fallback to text analysis
        const pageText = document.body.innerText;
        await processingManager.startProcessing(pageText, 'text');
      }
    } catch (error) {
      console.error('Analysis failed:', error);
    }
  };

  const toggleVoice = () => {
    if (isListening) {
      voiceRecognition.stop();
      setIsListening(false);
    } else {
      if (voiceRecognition.isAvailable()) {
        voiceRecognition.start();
      } else {
        alert('Voice recognition not supported in your browser');
      }
    }
  };

  const getProcessingIcon = () => {
    switch (processingState.status) {
      case 'analyzing':
      case 'processing':
        return <Loader className="w-5 h-5 animate-spin text-blue-500" />;
      case 'complete':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      default:
        return null;
    }
  };

  if (processingState.status !== 'idle') {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" />

        {/* Processing Panel */}
        <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl border border-white/10 p-8 max-w-md w-full mx-4 shadow-2xl">
          {/* Animated background */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-1/2 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
            <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000" />
          </div>

          <div className="relative z-10">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                {getProcessingIcon()}
                <h3 className="text-white font-semibold">
                  {processingState.status === 'analyzing' && 'Analyzing...'}
                  {processingState.status === 'processing' && 'Processing...'}
                  {processingState.status === 'complete' && 'Complete!'}
                  {processingState.status === 'error' && 'Error'}
                </h3>
              </div>
            </div>

            {/* Current Step */}
            <p className="text-white/70 text-sm mb-4">{processingState.currentStep}</p>

            {/* Progress Bar */}
            <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden mb-6 border border-white/20">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 transition-all duration-500"
                style={{ width: `${processingState.progress}%` }}
              />
            </div>

            {/* Progress Text */}
            <p className="text-center text-white/50 text-xs mb-4">{processingState.progress}% Complete</p>

            {/* Result Display */}
            {processingState.result && (
              <div className="bg-white/5 border border-white/10 rounded-lg p-4 mb-4">
                <h4 className="text-white font-semibold text-sm mb-2">Fact-Check Result</h4>
                <p className="text-white/70 text-sm">{processingState.result.verdict || 'Analysis complete'}</p>
              </div>
            )}

            {/* Error Display */}
            {processingState.error && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 mb-4">
                <p className="text-red-200 text-sm">{processingState.error}</p>
              </div>
            )}

            {/* Tip */}
            {processingState.status !== 'complete' && processingState.status !== 'error' && (
              <p className="text-white/50 text-xs text-center">
                Please don't scroll until analysis is complete
              </p>
            )}

            {/* Close Button */}
            {(processingState.status === 'complete' || processingState.status === 'error') && (
              <button
                onClick={() => processingManager.reset()}
                className="w-full mt-4 bg-white/10 hover:bg-white/20 text-white py-2 rounded-lg transition-colors duration-200"
              >
                Done
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`fixed bottom-6 right-6 z-40 transition-all duration-300 ${
          isExpanded ? 'scale-95' : 'hover:scale-110 active:scale-95'
        }`}
      >
        <div className="relative w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/50 hover:shadow-blue-500/70 transition-shadow cursor-pointer border border-white/20">
          {/* Animated rings */}
          {isListening && (
            <>
              <div className="absolute inset-0 rounded-full border-2 border-blue-400 animate-pulse opacity-75" />
              <div className="absolute inset-1 rounded-full border border-blue-300 animate-pulse opacity-50" />
            </>
          )}

          {/* Center icon */}
          <Mic className="w-7 h-7 text-white" />
        </div>
      </button>

      {/* Expanded Panel */}
      {isExpanded && (
        <div className="fixed bottom-24 right-6 z-40 w-80 bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl border border-white/10 shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-white font-semibold">Facto Assistant</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowSettings(true)}
                className="text-white/70 hover:text-white transition-colors p-1.5"
              >
                <Settings className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsExpanded(false)}
                className="text-white/70 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-4 space-y-3">
            {/* Voice Input Display */}
            {voiceText && (
              <div className="bg-white/5 border border-blue-500/30 rounded-lg p-3 mb-3">
                <p className="text-white/70 text-xs mb-1">You said:</p>
                <p className="text-white text-sm">{voiceText}</p>
              </div>
            )}

            {/* Voice Button */}
            <button
              onClick={toggleVoice}
              className={`w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-200 ${
                isListening
                  ? 'bg-red-500/20 border border-red-500/50 text-red-300 hover:bg-red-500/30'
                  : 'bg-blue-500/20 border border-blue-500/50 text-blue-300 hover:bg-blue-500/30'
              }`}
            >
              {isListening ? (
                <>
                  <MicOff className="w-4 h-4" />
                  Stop Listening
                </>
              ) : (
                <>
                  <Mic className="w-4 h-4" />
                  Start Voice Command
                </>
              )}
            </button>

            {/* Screenshot Button */}
            <button
              onClick={startScreenAnalysis}
              className="w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 bg-cyan-500/20 border border-cyan-500/50 text-cyan-300 hover:bg-cyan-500/30 transition-all duration-200"
            >
              <Image className="w-4 h-4" />
              Analyze Current Screen
            </button>

            {/* Manual Input Options */}
            <div className="border-t border-white/10 pt-3 mt-3">
              <p className="text-white/50 text-xs mb-3 font-semibold">Quick Actions</p>
              <div className="grid grid-cols-2 gap-2">
                <button className="py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1">
                  <Link2 className="w-3 h-3" />
                  Check Link
                </button>
                <button className="py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1">
                  <Video className="w-3 h-3" />
                  Check Video
                </button>
                <button className="py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1">
                  <Type className="w-3 h-3" />
                  Check Text
                </button>
                <button className="py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white text-xs font-semibold transition-colors">
                  More...
                </button>
              </div>
            </div>

            {/* Info */}
            <p className="text-white/40 text-xs text-center pt-2 border-t border-white/10">
              Say "check facts" or click Analyze to get started
            </p>
          </div>
        </div>
      )}

      {/* CSS for animations */}
      <style>{`
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>

      {/* Result Popup */}
      {resultData && (
        <ResultPopup
          result={resultData}
          isVisible={showResult}
          onClose={() => setShowResult(false)}
          duration={getPreferences().textPopupDuration}
          language={getPreferences().resultLanguage}
        />
      )}

      {/* User Settings */}
      <UserSettings isOpen={showSettings} onClose={() => setShowSettings(false)} />
    </>
  );
}
