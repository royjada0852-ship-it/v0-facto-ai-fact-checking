'use client'

import { FactCheckResult } from './resultFormatter'
import { formatResultForVoice, VoiceSpeed } from './resultFormatter'

export interface SpeechOptions {
  rate: number // 0.5 - 2.0
  pitch: number // 0.5 - 2.0
  volume: number // 0 - 1.0
  voiceGender: 'male' | 'female'
  language: string // BCP 47 language tag
}

export function getSpeechOptions(
  speed: VoiceSpeed,
  gender: 'male' | 'female',
  language: 'en' | 'es' | 'fr' | 'de'
): SpeechOptions {
  const speedMap: Record<VoiceSpeed, number> = {
    slow: 0.7,
    normal: 1.0,
    fast: 1.3,
  }

  const languageMap = {
    en: 'en-US',
    es: 'es-ES',
    fr: 'fr-FR',
    de: 'de-DE',
  }

  return {
    rate: speedMap[speed],
    pitch: gender === 'male' ? 0.8 : 1.2,
    volume: 1.0,
    voiceGender: gender,
    language: languageMap[language],
  }
}

export function speakResult(
  result: FactCheckResult,
  options: SpeechOptions,
  onStart?: () => void,
  onEnd?: () => void,
  onError?: (error: string) => void
): void {
  // Check browser support
  const SpeechSynthesisUtterance = window.SpeechSynthesisUtterance
  const speechSynthesis = window.speechSynthesis

  if (!SpeechSynthesisUtterance || !speechSynthesis) {
    onError?.('Speech synthesis not supported in this browser')
    return
  }

  // Format text for voice
  const text = formatResultForVoice(
    result,
    ['en', 'es', 'fr', 'de'].includes(options.language.split('-')[0])
      ? (options.language.split('-')[0] as 'en' | 'es' | 'fr' | 'de')
      : 'en'
  )

  // Create utterance
  const utterance = new SpeechSynthesisUtterance(text)

  // Set voice if available
  const voices = speechSynthesis.getVoices()
  const selectedVoice = voices.find(
    (v) =>
      v.lang.startsWith(options.language.split('-')[0]) &&
      (options.voiceGender === 'male'
        ? v.name.toLowerCase().includes('male')
        : v.name.toLowerCase().includes('female'))
  )

  if (selectedVoice) {
    utterance.voice = selectedVoice
  }

  // Configure speech
  utterance.rate = options.rate
  utterance.pitch = options.pitch
  utterance.volume = options.volume
  utterance.lang = options.language

  // Add event listeners
  utterance.onstart = () => onStart?.()
  utterance.onend = () => onEnd?.()
  utterance.onerror = (event) => onError?.(event.error)

  // Speak
  speechSynthesis.cancel() // Cancel any ongoing speech
  speechSynthesis.speak(utterance)
}

export function stopSpeaking(): void {
  if (window.speechSynthesis) {
    window.speechSynthesis.cancel()
  }
}

export function isSpeaking(): boolean {
  return window.speechSynthesis?.speaking ?? false
}
