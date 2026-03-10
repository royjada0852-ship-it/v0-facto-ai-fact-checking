'use client'

export type VoiceSpeed = 'slow' | 'normal' | 'fast'

export interface FactCheckResult {
  verdict: 'TRUE' | 'FALSE' | 'MISLEADING' | 'UNVERIFIED'
  confidence: number
  claim: string
  explanation: string
  sources: string[]
}

const FRIENDLY_MESSAGES = {
  en: {
    TRUE: {
      short: 'This is accurate',
      full: 'This claim has been verified as accurate based on multiple reliable sources.',
    },
    FALSE: {
      short: 'This is false',
      full: 'This claim is false. The accurate information is different from what is stated.',
    },
    MISLEADING: {
      short: 'This is misleading',
      full: 'This claim is partially true but presented in a misleading way. Here is the accurate context:',
    },
    UNVERIFIED: {
      short: 'This is unverified',
      full: 'We could not find reliable sources to verify this claim. More research is needed.',
    },
  },
  es: {
    TRUE: {
      short: 'Esto es preciso',
      full: 'Esta afirmación ha sido verificada como precisa según múltiples fuentes confiables.',
    },
    FALSE: {
      short: 'Esto es falso',
      full: 'Esta afirmación es falsa. La información precisa es diferente de lo declarado.',
    },
    MISLEADING: {
      short: 'Esto es engañoso',
      full: 'Esta afirmación es parcialmente verdadera pero se presenta de manera engañosa. Aquí está el contexto preciso:',
    },
    UNVERIFIED: {
      short: 'Esto no está verificado',
      full: 'No pudimos encontrar fuentes confiables para verificar esta afirmación. Se necesita más investigación.',
    },
  },
  fr: {
    TRUE: {
      short: 'C\'est exact',
      full: 'Cette affirmation a été vérifiée comme exacte selon plusieurs sources fiables.',
    },
    FALSE: {
      short: 'C\'est faux',
      full: 'Cette affirmation est fausse. Les informations exactes sont différentes de ce qui est déclaré.',
    },
    MISLEADING: {
      short: 'C\'est trompeur',
      full: 'Cette affirmation est partiellement vraie mais présentée de manière trompeuse. Voici le contexte exact :',
    },
    UNVERIFIED: {
      short: 'C\'est non vérifié',
      full: 'Nous n\'avons pas pu trouver de sources fiables pour vérifier cette affirmation. Plus de recherche est nécessaire.',
    },
  },
  de: {
    TRUE: {
      short: 'Das ist korrekt',
      full: 'Diese Aussage wurde als korrekt anhand mehrerer zuverlässiger Quellen überprüft.',
    },
    FALSE: {
      short: 'Das ist falsch',
      full: 'Diese Aussage ist falsch. Die genauen Informationen unterscheiden sich von der Aussage.',
    },
    MISLEADING: {
      short: 'Das ist irreführend',
      full: 'Diese Aussage ist teilweise wahr, wird aber auf irreführende Weise präsentiert. Hier ist der genaue Kontext:',
    },
    UNVERIFIED: {
      short: 'Das ist nicht überprüft',
      full: 'Wir konnten zuverlässige Quellen zur Überprüfung dieser Aussage nicht finden. Weitere Recherche ist erforderlich.',
    },
  },
}

export function formatResultForDisplay(
  result: FactCheckResult,
  language: 'en' | 'es' | 'fr' | 'de' = 'en'
): string {
  const messages = FRIENDLY_MESSAGES[language]
  const verdictMessage = messages[result.verdict]
  
  return `${verdictMessage.full}\n\n"${result.claim}"\n\nConfidence: ${result.confidence}%`
}

export function formatResultForVoice(
  result: FactCheckResult,
  language: 'en' | 'es' | 'fr' | 'de' = 'en'
): string {
  const messages = FRIENDLY_MESSAGES[language]
  const verdictMessage = messages[result.verdict]
  
  let voiceText = verdictMessage.full
  
  if (result.explanation) {
    voiceText += `. ${result.explanation}`
  }
  
  voiceText += `. Confidence level: ${result.confidence} percent.`
  
  if (result.sources.length > 0) {
    voiceText += ` This information is based on ${result.sources.length} verified sources.`
  }
  
  return voiceText
}

export function getShortVerdict(
  verdict: 'TRUE' | 'FALSE' | 'MISLEADING' | 'UNVERIFIED',
  language: 'en' | 'es' | 'fr' | 'de' = 'en'
): string {
  return FRIENDLY_MESSAGES[language][verdict].short
}

export function getVerdictColor(verdict: 'TRUE' | 'FALSE' | 'MISLEADING' | 'UNVERIFIED'): string {
  switch (verdict) {
    case 'TRUE':
      return 'bg-green-100 text-green-900 dark:bg-green-900/30 dark:text-green-300'
    case 'FALSE':
      return 'bg-red-100 text-red-900 dark:bg-red-900/30 dark:text-red-300'
    case 'MISLEADING':
      return 'bg-yellow-100 text-yellow-900 dark:bg-yellow-900/30 dark:text-yellow-300'
    case 'UNVERIFIED':
      return 'bg-gray-100 text-gray-900 dark:bg-gray-900/30 dark:text-gray-300'
  }
}
