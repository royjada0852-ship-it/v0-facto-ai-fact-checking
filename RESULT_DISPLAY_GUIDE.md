# Facto Result Display System Guide

## Overview

The Facto application now includes a complete result display system that shows fact-checking results to users in multiple formats: text popup, voice announcement, or both. Users can customize how they want to receive results through the settings panel.

---

## Features

### 1. Text Result Popup
- Beautiful glassmorphic modal dialog
- Shows verdict, confidence score, claim, explanation, and sources
- Auto-closes after customizable duration (2-10 seconds)
- Accessible with close button and backdrop click
- Smooth animations (slide-up, scale-in)

### 2. Voice Results
- Browser native Web Speech API text-to-speech
- Multiple language support: English, Spanish, French, German
- Customizable voice speed: Slow, Normal, Fast
- Voice gender selection: Male or Female
- User-friendly explanations in natural language

### 3. User Preferences Panel
- One-click access to settings via gear icon
- Save preferences to browser localStorage
- Settings persist across sessions
- Beautiful animated settings UI

---

## User Settings

Users can customize result delivery by clicking the Settings icon in the Facto Assistant:

### Output Mode
- **Text Only**: Displays text popup modal
- **Voice Only**: Reads result aloud via text-to-speech
- **Both**: Shows popup and reads simultaneously (recommended)

### Voice Settings
- **Voice Speed**: Slow (0.7x) | Normal (1.0x) | Fast (1.3x)
- **Voice Gender**: Male or Female
- **Auto-read Results**: Auto-play voice results after analysis
- **Text Popup Duration**: 2-10 seconds (default 5 seconds)

### Language
- English (en-US)
- Spanish (es-ES)
- French (fr-FR)
- German (de-DE)

---

## Result Display Flow

### When User Triggers Analysis:

1. **Processing Starts**
   ```
   - User says "check facts" or clicks "Analyze Screen"
   - Screen capture begins
   - Scroll locks (prevents user scrolling)
   - Progress modal shows real-time updates
   ```

2. **Analysis Completes**
   ```
   - Result generated (text/voice as per settings)
   - Scroll unlocks automatically
   - Text popup appears (if enabled)
   - Voice reads result (if enabled)
   ```

3. **User Interaction**
   ```
   - Text popup auto-closes after duration
   - Voice finishes speaking
   - User can manually close popup
   - Settings button available for adjustments
   ```

---

## Result Format Examples

### English Results

**TRUE Verdict:**
```
"This is accurate"
"This claim has been verified as accurate based on multiple reliable sources."
```

**FALSE Verdict:**
```
"This is false"
"This claim is false. The accurate information is different from what is stated."
```

**MISLEADING Verdict:**
```
"This is misleading"
"This claim is partially true but presented in a misleading way. Here is the accurate context:"
```

**UNVERIFIED Verdict:**
```
"This is unverified"
"We could not find reliable sources to verify this claim. More research is needed."
```

### Multi-language Support

The same message structure is available in Spanish, French, and German:

**Spanish (Español):**
```
- VERDADERO: "Esto es preciso"
- FALSO: "Esto es falso"
- ENGAÑOSO: "Esto es engañoso"
- NO VERIFICADO: "Esto no está verificado"
```

**French (Français):**
```
- VRAI: "C'est exact"
- FAUX: "C'est faux"
- TROMPEUR: "C'est trompeur"
- NON VÉRIFIÉ: "C'est non vérifié"
```

**German (Deutsch):**
```
- WAHR: "Das ist korrekt"
- FALSCH: "Das ist falsch"
- IRREFÜHREND: "Das ist irreführend"
- NICHT ÜBERPRÜFT: "Das ist nicht überprüft"
```

---

## Component Architecture

### ResultPopup Component
**File:** `components/ResultPopup.tsx`
- Displays fact-check result with verdict, confidence, and sources
- Animated entrance/exit
- Keyboard and click-outside support
- Customizable duration

### UserSettings Component
**File:** `components/UserSettings.tsx`
- Settings panel for user preferences
- Toggles for output mode, voice settings, language
- Persistence to localStorage
- Beautiful animated modal

### Supporting Libraries

**User Preferences:**
`lib/userPreferences.ts` - localStorage management for settings

**Result Formatter:**
`lib/resultFormatter.ts` - User-friendly text generation in 4 languages

**Voice Result:**
`lib/voiceResult.ts` - Speech synthesis wrapper with customization options

---

## Implementation Details

### How Results Flow:

1. **Processing Manager** (`lib/processingManager.ts`)
   - Triggers analysis
   - Emits state updates to subscribers
   - Returns `FactCheckResult` object on completion

2. **SiriAssistant** (`components/SiriAssistant.tsx`)
   - Listens for processing completion
   - Checks user preferences
   - Displays ResultPopup if text is enabled
   - Calls `speakResult()` if voice is enabled
   - Manages result state

3. **Result Display**
   - Popup shows for customizable duration
   - Voice reads in selected language/speed
   - Auto-hide or manual close
   - Settings accessible anytime

---

## Result Data Structure

```typescript
interface FactCheckResult {
  verdict: 'TRUE' | 'FALSE' | 'MISLEADING' | 'UNVERIFIED'
  confidence: number         // 0-100
  claim: string             // Original claim
  explanation: string       // Detailed explanation
  sources: string[]         // Array of source names
}
```

### Verdict Color Coding:
- **TRUE**: Green (#10b981)
- **FALSE**: Red (#ef4444)
- **MISLEADING**: Yellow (#f59e0b)
- **UNVERIFIED**: Gray (#6b7280)

---

## Customization Guide

### Changing Default Settings:

Edit `lib/userPreferences.ts`:
```typescript
const DEFAULT_PREFERENCES: UserPreferences = {
  outputMode: 'both',           // Change to 'text' or 'voice'
  voiceEnabled: true,           // Toggle voice
  voiceSpeed: 'normal',         // 'slow', 'normal', 'fast'
  voiceGender: 'female',        // 'male' or 'female'
  textPopupDuration: 5000,      // Duration in ms
  autoReadResults: true,        // Auto-play voice
  resultLanguage: 'en',         // Default language
}
```

### Adding New Languages:

1. Edit `lib/resultFormatter.ts`:
   ```typescript
   const FRIENDLY_MESSAGES = {
     en: { /* ... */ },
     es: { /* ... */ },
     fr: { /* ... */ },
     de: { /* ... */ },
     zh: { /* new language */ }
   }
   ```

2. Update `lib/userPreferences.ts` type:
   ```typescript
   resultLanguage: 'en' | 'es' | 'fr' | 'de' | 'zh'
   ```

3. Add to UserSettings component

---

## Integration with Real APIs

### When Adding Real Fact-Check APIs:

1. **Update processingManager.ts:**
   ```typescript
   // Modify performAnalysis() to call your real API
   const response = await fetch('https://your-api.com/verify', {
     method: 'POST',
     body: JSON.stringify({ claim: contentData })
   })
   ```

2. **Ensure response format:**
   ```typescript
   {
     verdict: 'TRUE' | 'FALSE' | 'MISLEADING' | 'UNVERIFIED',
     confidence: number,
     explanation: string,
     sources: string[]
   }
   ```

3. **No UI changes needed** - the system automatically displays the result!

---

## Accessibility Features

- Screen reader support via semantic HTML
- High contrast mode friendly
- Keyboard navigation (Escape to close)
- ARIA labels on interactive elements
- Voice synthesis support for all browsers
- Clear, user-friendly language

---

## Troubleshooting

### Voice Not Playing:
- Check browser supports Web Speech API
- Verify volume is not muted
- Check system speech settings
- Try a different language

### Settings Not Saving:
- Ensure localStorage is enabled
- Check browser privacy settings
- Try clearing cache
- Use a private/incognito window to test

### Results Not Showing:
- Verify settings have outputMode enabled
- Check browser console for errors
- Ensure analysis API is responding
- Verify ResultPopup component is imported

---

## Performance Notes

- Result display is optimized for 60fps animations
- Voice synthesis runs asynchronously without blocking UI
- Settings saved to localStorage (no network calls)
- Results cached during session for instant re-display

---

## Future Enhancements

Possible additions when integrating real APIs:

1. **Rich Result Display**
   - Timeline of fact-checks
   - Source credibility scores
   - Related claims

2. **Advanced Voice**
   - Natural pause/emphasis
   - Different voice personas
   - Emotional tone adjustment

3. **Multi-language Enhancement**
   - More language support
   - Auto-detection based on user location
   - Right-to-left language support

4. **Analytics**
   - Track result types by user
   - Popular claims analyzed
   - User preference trends
