'use client'

import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { X, Settings, Volume2, MessageSquare, Globe } from 'lucide-react'
import { getPreferences, savePreferences, type UserPreferences, type OutputMode } from '@/lib/userPreferences'
import { type VoiceSpeed } from '@/lib/resultFormatter'

interface UserSettingsProps {
  isOpen: boolean
  onClose: () => void
}

export function UserSettings({ isOpen, onClose }: UserSettingsProps) {
  const [preferences, setPreferences] = useState<UserPreferences | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    setPreferences(getPreferences())
  }, [isOpen])

  const handleSave = () => {
    if (preferences) {
      setIsSaving(true)
      savePreferences(preferences)
      setTimeout(() => {
        setIsSaving(false)
        onClose()
      }, 500)
    }
  }

  const updatePreference = <K extends keyof UserPreferences>(key: K, value: UserPreferences[K]) => {
    if (preferences) {
      setPreferences({ ...preferences, [key]: value })
    }
  }

  if (!isOpen || !preferences) return null

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      {/* Settings Panel */}
      <div className="relative glass-card max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 space-y-6 animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between sticky top-0">
          <div className="flex items-center gap-2">
            <Settings className="w-6 h-6 text-accent" />
            <h2 className="text-2xl font-bold text-foreground">Preferences</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-white/20 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Output Mode Section */}
        <div className="space-y-3">
          <label className="flex items-center gap-2 font-semibold text-foreground">
            <MessageSquare className="w-5 h-5 text-accent" />
            Result Display Mode
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(['text', 'voice', 'both'] as OutputMode[]).map((mode) => (
              <button
                key={mode}
                onClick={() => updatePreference('outputMode', mode)}
                className={`p-3 rounded-lg border-2 transition-all capitalize font-medium text-sm ${
                  preferences.outputMode === mode
                    ? 'border-accent bg-accent/20 text-foreground'
                    : 'border-white/20 bg-white/5 text-muted-foreground hover:border-accent/50'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            Choose how you want to receive fact-check results
          </p>
        </div>

        {/* Voice Settings */}
        <div className="space-y-4 p-4 bg-white/5 border border-white/10 rounded-xl">
          <label className="flex items-center gap-2 font-semibold text-foreground">
            <Volume2 className="w-5 h-5 text-accent" />
            Voice Settings
          </label>

          {/* Voice Speed */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-foreground">Voice Speed</label>
            <div className="flex gap-2">
              {(['slow', 'normal', 'fast'] as VoiceSpeed[]).map((speed) => (
                <button
                  key={speed}
                  onClick={() => updatePreference('voiceSpeed', speed)}
                  className={`flex-1 py-2 rounded-lg transition-all capitalize text-xs font-medium ${
                    preferences.voiceSpeed === speed
                      ? 'bg-accent text-accent-foreground'
                      : 'bg-white/10 text-muted-foreground hover:bg-white/20'
                  }`}
                >
                  {speed}
                </button>
              ))}
            </div>
          </div>

          {/* Voice Gender */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-foreground">Voice Gender</label>
            <div className="flex gap-2">
              {(['male', 'female'] as const).map((gender) => (
                <button
                  key={gender}
                  onClick={() => updatePreference('voiceGender', gender)}
                  className={`flex-1 py-2 rounded-lg transition-all capitalize text-xs font-medium ${
                    preferences.voiceGender === gender
                      ? 'bg-accent text-accent-foreground'
                      : 'bg-white/10 text-muted-foreground hover:bg-white/20'
                  }`}
                >
                  {gender}
                </button>
              ))}
            </div>
          </div>

          {/* Auto-read toggle */}
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-foreground">Auto-read Results</label>
            <button
              onClick={() => updatePreference('autoReadResults', !preferences.autoReadResults)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                preferences.autoReadResults
                  ? 'bg-accent/30 text-accent border border-accent/50'
                  : 'bg-white/10 text-muted-foreground border border-white/20'
              }`}
            >
              {preferences.autoReadResults ? 'ON' : 'OFF'}
            </button>
          </div>

          {/* Popup Duration */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-foreground">Text Popup Duration</label>
            <input
              type="range"
              min="2000"
              max="10000"
              step="1000"
              value={preferences.textPopupDuration}
              onChange={(e) => updatePreference('textPopupDuration', parseInt(e.target.value))}
              className="w-full cursor-pointer"
            />
            <p className="text-xs text-muted-foreground">
              {preferences.textPopupDuration / 1000} seconds
            </p>
          </div>
        </div>

        {/* Language Section */}
        <div className="space-y-3">
          <label className="flex items-center gap-2 font-semibold text-foreground">
            <Globe className="w-5 h-5 text-accent" />
            Language
          </label>
          <div className="grid grid-cols-2 gap-2">
            {(['en', 'es', 'fr', 'de'] as const).map((lang) => {
              const langNames = { en: 'English', es: 'Español', fr: 'Français', de: 'Deutsch' }
              return (
                <button
                  key={lang}
                  onClick={() => updatePreference('resultLanguage', lang)}
                  className={`p-2 rounded-lg border-2 transition-all font-medium text-sm ${
                    preferences.resultLanguage === lang
                      ? 'border-accent bg-accent/20 text-foreground'
                      : 'border-white/20 bg-white/5 text-muted-foreground hover:border-accent/50'
                  }`}
                >
                  {langNames[lang]}
                </button>
              )
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4">
          <Button variant="outline" className="flex-1" onClick={onClose}>
            Cancel
          </Button>
          <Button
            className="flex-1"
            onClick={handleSave}
            disabled={isSaving}
          >
            {isSaving ? 'Saving...' : 'Save Preferences'}
          </Button>
        </div>
      </div>
    </div>
  )
}
