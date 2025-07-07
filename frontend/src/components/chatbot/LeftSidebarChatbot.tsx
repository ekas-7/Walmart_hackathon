import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Bot, Mic, Send, Loader2, User } from 'lucide-react';
import { useChatbotStore } from '../../stores/chatbotStore';
import { useEnhancedVoiceRecognition } from '../../hooks/useVoiceRecognition';

const LeftSidebarChatbot: React.FC = () => {
  const { isOpen, messages, isTyping, processUserMessage, setOpen } = useChatbotStore();
  const [inputText, setInputText] = React.useState('');

  const {
    isListening,
    isSupported,
    transcript,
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
    }
  });

  const handleVoiceToggle = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const handleSendMessage = async () => {
    const message = inputText.trim();
    if (!message || isTyping) return;

    setInputText('');
    if (isListening) stopListening();
    await processUserMessage(message, false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Left Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: -400 }}
            animate={{ x: 0 }}
            exit={{ x: -400 }}
            transition={{ 
              type: "tween", 
              duration: 0.12,
              ease: "easeInOut"
            }}
            className="fixed left-0 top-0 h-full w-96 bg-white z-50 flex flex-col shadow-lg"
            style={{
              borderTopRightRadius: '12px',
              borderBottomRightRadius: '12px',
            }}
          >
            {/* Header - Walmart Blue */}
            <div 
              className="bg-blue-600 text-white p-4 flex items-center justify-between"
              style={{
                borderTopRightRadius: '12px'
              }}
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-yellow-400 rounded-lg flex items-center justify-center">
                  <Bot className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Shopping Assistant</h3>
                  <p className="text-sm opacity-90">Ask me anything</p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="p-2 hover:bg-blue-700 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
              {messages.map((message) => (
                <MessageBubble key={message.id} message={message} />
              ))}
              
              {isTyping && (
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span className="text-sm">Thinking...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Voice Recording Status */}
            {isListening && (
              <div className="bg-yellow-400 px-4 py-3 border-l-4 border-yellow-500">
                <div className="flex items-center gap-2 text-blue-900">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                  <span className="text-sm font-medium">🎤 Listening...</span>
                </div>
                {transcript && (
                  <div className="mt-2 text-sm text-blue-800 bg-white/50 p-2 rounded">
                    "{transcript}"
                  </div>
                )}
              </div>
            )}

            {/* Input Area */}
            <div 
              className="p-4 border-t bg-white"
              style={{
                borderBottomRightRadius: '12px'
              }}
            >
              <div className="flex items-center gap-2">
                {/* Voice Button */}
                {isSupported && (
                  <button
                    onClick={handleVoiceToggle}
                    disabled={isTyping}
                    className={`p-3 rounded-lg transition-colors ${
                      isListening 
                        ? 'bg-red-500 hover:bg-red-600 text-white' 
                        : 'bg-yellow-400 hover:bg-yellow-500 text-blue-600'
                    } ${isTyping ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <Mic className="w-5 h-5" />
                  </button>
                )}

                {/* Text Input */}
                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type your message..."
                    disabled={isTyping}
                    className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  
                  <button
                    onClick={handleSendMessage}
                    disabled={!inputText.trim() || isTyping}
                    className={`absolute right-2 top-1/2 transform -translate-y-1/2 p-2 rounded-md transition-colors ${
                      inputText.trim() && !isTyping
                        ? 'bg-blue-600 hover:bg-blue-700 text-white'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    {isTyping ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Quick Suggestions */}
              {!isListening && !inputText && (
                <div className="mt-3 text-xs text-gray-500">
                  <div className="mb-1 font-medium text-gray-700">Try these:</div>
                  <div className="space-y-1">
                    <div>• "Add milk to my cart"</div>
                    <div>• "Find laptops under $1000"</div>
                    <div>• "Show healthy snacks"</div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

// Message Bubble Component
const MessageBubble: React.FC<{ message: any }> = ({ message }) => {
  const isUser = message.type === 'user';
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
    >
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
        isUser 
          ? 'bg-blue-600 text-white' 
          : 'bg-yellow-400 text-blue-600'
      }`}>
        {isUser ? (
          <User className="w-4 h-4" />
        ) : (
          <Bot className="w-4 h-4" />
        )}
      </div>
      
      <div className={`max-w-[75%] ${isUser ? 'text-right' : 'text-left'}`}>
        <div className={`inline-block p-3 rounded-lg ${
          isUser 
            ? 'bg-blue-600 text-white' 
            : 'bg-white border border-gray-200 text-gray-800 shadow-sm'
        }`}>
          <p className="text-sm leading-relaxed">{message.content}</p>
          
          {/* Voice indicator */}
          {message.isVoice && (
            <div className="mt-2 flex items-center gap-1 opacity-70">
              <Mic className="w-3 h-3" />
              <span className="text-xs">Voice</span>
            </div>
          )}
        </div>
        
        <div className={`text-xs text-gray-500 mt-1 ${isUser ? 'text-right' : 'text-left'}`}>
          {new Date(message.timestamp).toLocaleTimeString([], { 
            hour: '2-digit', 
            minute: '2-digit' 
          })}
        </div>
      </div>
    </motion.div>
  );
};

export default LeftSidebarChatbot;
