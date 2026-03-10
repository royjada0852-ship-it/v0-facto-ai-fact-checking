// Voice Recognition Utility
// Uses Web Speech API locally with placeholders for external AI services

interface VoiceRecognitionConfig {
  onStart?: () => void;
  onResult?: (transcript: string) => void;
  onError?: (error: string) => void;
  onEnd?: () => void;
}

export class FactoVoiceRecognition {
  private recognition: SpeechRecognition | null = null;
  private isListening: boolean = false;
  private config: VoiceRecognitionConfig;

  constructor(config: VoiceRecognitionConfig = {}) {
    this.config = config;
    
    // Initialize Web Speech API
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      
      if (SpeechRecognition) {
        this.recognition = new SpeechRecognition();
        this.setupRecognition();
      }
    }
  }

  private setupRecognition() {
    if (!this.recognition) return;

    this.recognition.continuous = true;
    this.recognition.interimResults = true;
    this.recognition.lang = 'en-US';

    this.recognition.onstart = () => {
      this.isListening = true;
      this.config.onStart?.();
    };

    this.recognition.onresult = (event: any) => {
      let interim = '';
      let final = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        
        if (event.results[i].isFinal) {
          final += transcript + ' ';
        } else {
          interim += transcript;
        }
      }

      if (final) {
        this.config.onResult?.(final.trim());
        // Process voice command with AI service placeholder
        this.processVoiceCommand(final.trim());
      }
    };

    this.recognition.onerror = (event: any) => {
      this.config.onError?.(event.error);
    };

    this.recognition.onend = () => {
      this.isListening = false;
      this.config.onEnd?.();
    };
  }

  private async processVoiceCommand(transcript: string) {
    try {
      // Placeholder for external voice AI service (Groq, OpenAI Whisper, etc.)
      // Will integrate with actual service later
      const response = await fetch('/api/voice-command', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          transcript,
          timestamp: new Date().toISOString(),
          source: 'voice'
        })
      });

      if (response.ok) {
        const data = await response.json();
        return data;
      }
    } catch (error) {
      console.error('Voice command processing error:', error);
    }
  }

  start() {
    if (this.recognition && !this.isListening) {
      this.recognition.start();
    }
  }

  stop() {
    if (this.recognition && this.isListening) {
      this.recognition.stop();
    }
  }

  isAvailable() {
    return this.recognition !== null;
  }

  getListeningStatus() {
    return this.isListening;
  }
}
