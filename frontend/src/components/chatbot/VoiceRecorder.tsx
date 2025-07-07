import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mic, MicOff, Send, Loader2 } from 'lucide-react';
import { useEnhancedVoiceRecognition } from '../../hooks/useVoiceRecognition';
import { useChatbotStore } from '../../stores/chatbotStore';

const VoiceRecorder: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const { processUserMessage, isTyping, setVoiceRecording } = useChatbotStore();

  const {
    isListening,
    isSupported,
    transcript,
    isTranscribing,
    fallbackMode,
    startListening,
    stopListening
  } = useEnhancedVoiceRecognition({
    onResult: (transcript) => {
      if (transcript.trim()) {
        processUserMessage(transcript, true);
        setInputText('');
      }
    },
    onError: (error) => {
      console.error('Voice error:', error);
      setVoiceRecording({ error: error.message });
    }
  });

  const handleVoiceToggle = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputText.trim() && !isTyping) {
      processUserMessage(inputText.trim(), false);
      setInputText('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleTextSubmit(e);
    }
  };

  return (
    <div className="p-4 border-t border-gray-200 bg-white">
      {/* Voice transcript display */}
      {isListening && transcript && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-3 p-2 bg-blue-50 rounded-lg text-sm text-blue-800"
        >
          <span className="font-medium">Listening:</span> {transcript}
        </motion.div>
      )}

      {/* Input form */}
      <form onSubmit={handleTextSubmit} className="flex items-center gap-2">
        <div className="flex-1 relative">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type a message or use voice..."
            className="w-full p-3 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={isTyping || isListening}
          />
          
          {/* Voice button inside input */}
          {isSupported && (
            <motion.button
              type="button"
              onClick={handleVoiceToggle}
              className={`absolute right-2 top-1/2 transform -translate-y-1/2 p-2 rounded-full transition-colors ${
                isListening 
                  ? 'bg-red-100 text-red-600 hover:bg-red-200' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={isTyping}
            >
              {isListening ? (
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  <MicOff className="w-4 h-4" />
                </motion.div>
              ) : (
                <Mic className="w-4 h-4" />
              )}
            </motion.button>
          )}
        </div>

        {/* Send button */}
        <motion.button
          type="submit"
          disabled={(!inputText.trim() && !isListening) || isTyping}
          className="p-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {isTyping ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <Send className="w-5 h-5" />
          )}
        </motion.button>
      </form>

      {/* Quick action buttons */}
      <div className="mt-3 flex flex-wrap gap-2">
        {[
          "Add milk to cart",
          "Find gaming PC under $1000",
          "Show diabetic-friendly snacks",
          "Checkout my cart"
        ].map((suggestion, index) => (
          <motion.button
            key={index}
            onClick={() => {
              setInputText(suggestion);
              processUserMessage(suggestion, false);
            }}
            className="px-3 py-1 text-xs bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={isTyping}
          >
            {suggestion}
          </motion.button>
        ))}
      </div>

      {/* Voice support warning */}
      {!isSupported && (
        <div className="mt-2 text-xs text-amber-600 bg-amber-50 p-2 rounded">
          Voice recognition is not supported in this browser. Please use text input.
        </div>
      )}
    </div>
  );
};

export default VoiceRecorder;
