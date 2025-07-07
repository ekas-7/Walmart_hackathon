import { useState, useEffect, useCallback, useRef } from 'react';
import { VoiceConfig, SpeechRecognitionResult, VoiceError } from '../types/voice';

interface UseVoiceRecognitionProps {
  onResult: (transcript: string) => void;
  onError?: (error: VoiceError) => void;
  config?: Partial<VoiceConfig>;
}

export const useVoiceRecognition = ({
  onResult,
  onError,
  config = {}
}: UseVoiceRecognitionProps) => {
  const [isListening, setIsListening] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [recognition, setRecognition] = useState<any>(null);

  const defaultConfig: VoiceConfig = {
    continuous: false,
    interimResults: true,
    language: 'en-US',
    maxAlternatives: 1,
    ...config
  };

  useEffect(() => {
    // Check if Web Speech API is supported
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (SpeechRecognition) {
      setIsSupported(true);
      const recognitionInstance = new SpeechRecognition();
      
      // Configure recognition
      recognitionInstance.continuous = defaultConfig.continuous;
      recognitionInstance.interimResults = defaultConfig.interimResults;
      recognitionInstance.lang = defaultConfig.language;
      recognitionInstance.maxAlternatives = defaultConfig.maxAlternatives;

      // Event handlers
      recognitionInstance.onresult = (event: any) => {
        let finalTranscript = '';
        let interimTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript;
          } else {
            interimTranscript += transcript;
          }
        }

        const currentTranscript = finalTranscript || interimTranscript;
        setTranscript(currentTranscript);

        if (finalTranscript) {
          onResult(finalTranscript.trim());
          setIsListening(false);
        }
      };

      recognitionInstance.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        const error: VoiceError = {
          error: event.error,
          code: event.error,
          message: getErrorMessage(event.error)
        };
        
        if (onError) {
          onError(error);
        }
        
        setIsListening(false);
      };

      recognitionInstance.onend = () => {
        setIsListening(false);
      };

      recognitionInstance.onstart = () => {
        setIsListening(true);
        setTranscript('');
      };

      setRecognition(recognitionInstance);
    } else {
      setIsSupported(false);
      console.warn('Web Speech API is not supported in this browser');
    }

    return () => {
      if (recognition) {
        recognition.stop();
      }
    };
  }, []);

  const startListening = useCallback(() => {
    if (recognition && !isListening) {
      try {
        recognition.start();
      } catch (error) {
        console.error('Error starting speech recognition:', error);
      }
    }
  }, [recognition, isListening]);

  const stopListening = useCallback(() => {
    if (recognition && isListening) {
      recognition.stop();
    }
  }, [recognition, isListening]);

  const toggleListening = useCallback(() => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  }, [isListening, startListening, stopListening]);

  return {
    isListening,
    isSupported,
    transcript,
    startListening,
    stopListening,
    toggleListening
  };
};

function getErrorMessage(error: string): string {
  switch (error) {
    case 'no-speech':
      return 'No speech was detected. Please try again.';
    case 'audio-capture':
      return 'Audio capture failed. Please check your microphone.';
    case 'not-allowed':
      return 'Microphone access denied. Please allow microphone access.';
    case 'network':
      return 'Network error occurred. Please check your connection.';
    case 'language-not-supported':
      return 'Language not supported.';
    case 'service-not-allowed':
      return 'Speech recognition service not allowed.';
    default:
      return `Speech recognition error: ${error}`;
  }
}

// Fallback to Groq Whisper API if Web Speech API is not available
export const useGroqWhisperFallback = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          sampleRate: 16000,
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true
        }
      });
      
      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: 'audio/webm;codecs=opus'
      });
      
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        setAudioBlob(blob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Failed to start recording:', error);
      throw error;
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const transcribeWithGroqWhisper = async (audioBlob: Blob): Promise<string> => {
    setIsTranscribing(true);
    
    try {
      const formData = new FormData();
      formData.append('audio', audioBlob, 'recording.webm');

      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/chatbot/transcribe`, {
        method: 'POST',
        body: formData,
        headers: {
          ...(localStorage.getItem('authToken') ? {
            'Authorization': `Bearer ${localStorage.getItem('authToken')}`
          } : {})
        }
      });

      if (!response.ok) {
        throw new Error(`Transcription failed: ${response.status}`);
      }

      const data = await response.json();
      
      if (!data.success) {
        throw new Error(data.error || 'Transcription failed');
      }

      return data.transcript || '';
    } catch (error) {
      console.error('Groq Whisper transcription error:', error);
      throw error;
    } finally {
      setIsTranscribing(false);
    }
  };

  const transcribeCurrentRecording = async (): Promise<string> => {
    if (!audioBlob) {
      throw new Error('No audio recording available');
    }
    
    return transcribeWithGroqWhisper(audioBlob);
  };

  const clearRecording = () => {
    setAudioBlob(null);
    chunksRef.current = [];
  };

  return {
    isRecording,
    audioBlob,
    isTranscribing,
    startRecording,
    stopRecording,
    transcribeWithGroqWhisper,
    transcribeCurrentRecording,
    clearRecording
  };
};

// Enhanced voice recognition hook with Groq fallback
export const useEnhancedVoiceRecognition = ({
  onResult,
  onError,
  config = {}
}: UseVoiceRecognitionProps) => {
  const webSpeechHook = useVoiceRecognition({ onResult, onError, config });
  const groqWhisperHook = useGroqWhisperFallback();
  
  const [fallbackMode, setFallbackMode] = useState(false);

  // Automatically switch to Groq fallback if Web Speech API fails
  const handleWebSpeechError = useCallback((error: VoiceError) => {
    console.warn('Web Speech API error, switching to Groq Whisper:', error);
    setFallbackMode(true);
    onError?.(error);
  }, [onError]);

  // Enhanced start listening that tries Web Speech first, falls back to Groq
  const startListening = useCallback(async () => {
    if (!fallbackMode && webSpeechHook.isSupported) {
      webSpeechHook.startListening();
    } else {
      // Use Groq Whisper fallback
      try {
        await groqWhisperHook.startRecording();
      } catch (error) {
        onError?.({ 
          error: 'audio-capture',
          message: 'Failed to start audio recording' 
        });
      }
    }
  }, [fallbackMode, webSpeechHook, groqWhisperHook, onError]);

  const stopListening = useCallback(async () => {
    if (!fallbackMode && webSpeechHook.isSupported) {
      webSpeechHook.stopListening();
    } else {
      // Stop Groq recording and transcribe
      groqWhisperHook.stopRecording();
      
      try {
        const transcript = await groqWhisperHook.transcribeCurrentRecording();
        if (transcript.trim()) {
          onResult(transcript);
        }
        groqWhisperHook.clearRecording();
      } catch (error) {
        onError?.({ 
          error: 'network',
          message: 'Failed to transcribe audio' 
        });
      }
    }
  }, [fallbackMode, webSpeechHook, groqWhisperHook, onResult, onError]);

  return {
    isListening: fallbackMode ? groqWhisperHook.isRecording : webSpeechHook.isListening,
    isSupported: webSpeechHook.isSupported || true, // Always supported with Groq fallback
    transcript: fallbackMode ? '' : webSpeechHook.transcript,
    isTranscribing: groqWhisperHook.isTranscribing,
    fallbackMode,
    startListening,
    stopListening,
    toggleListening: () => {
      if (fallbackMode ? groqWhisperHook.isRecording : webSpeechHook.isListening) {
        stopListening();
      } else {
        startListening();
      }
    }
  };
};
