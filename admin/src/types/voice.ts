export interface VoiceConfig {
  continuous?: boolean;
  interimResults?: boolean;
  language?: string;
  maxAlternatives?: number;
}

export interface SpeechRecognitionResult {
  transcript: string;
  confidence?: number;
}

export interface VoiceError {
  error: string;
  code?: string;
  message: string;
}
