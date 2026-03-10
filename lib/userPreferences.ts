'use client'

import { type VoiceSpeed } from './resultFormatter'

export type OutputMode = 'text' | 'voice' | 'both'

export interface UserPreferences {
  outputMode: OutputMode
  voiceEnabled: boolean
  voiceSpeed: VoiceSpeed
  voiceGender: 'male' | 'female'
  textPopupDuration: number // milliseconds
  autoReadResults: boolean
  resultLanguage: 'en' | 'es' | 'fr' | 'de'
}

const STORAGE_KEY = 'facto_user_preferences'

const DEFAULT_PREFERENCES: UserPreferences = {
  outputMode: 'both',
  voiceEnabled: true,
  voiceSpeed: 'normal',
  voiceGender: 'female',
  textPopupDuration: 5000,
  autoReadResults: true,
  resultLanguage: 'en',
}

export function getPreferences(): UserPreferences {
  if (typeof window === 'undefined') return DEFAULT_PREFERENCES
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? { ...DEFAULT_PREFERENCES, ...JSON.parse(stored) } : DEFAULT_PREFERENCES
  } catch {
    return DEFAULT_PREFERENCES
  }
}

export function savePreferences(prefs: Partial<UserPreferences>): void {
  if (typeof window === 'undefined') return
  
  const current = getPreferences()
  const updated = { ...current, ...prefs }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
}

export function resetPreferences(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem(STORAGE_KEY)
}
