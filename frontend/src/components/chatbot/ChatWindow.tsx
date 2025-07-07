import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, User, Loader2, Package, ShoppingCart, Heart, CheckCircle } from 'lucide-react';
import { useChatbotStore } from '../../stores/chatbotStore';
import { Message } from '../../types/chatbot';
import VoiceRecorder from './VoiceRecorder';

const ChatWindow: React.FC = () => {
  const { isOpen, messages, isTyping } = useChatbotStore();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.95 }}
        transition={{ duration: 0.2 }}
        className="fixed bottom-24 right-6 w-96 h-[500px] bg-white rounded-lg shadow-2xl border border-gray-200 z-40 flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4 flex items-center gap-3">
          <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold">Walmart Assistant</h3>
            <p className="text-xs opacity-90">AI-powered shopping helper</p>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
          
          {isTyping && (
            <div className="flex items-center gap-2 text-gray-500">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span className="text-sm">Assistant is thinking...</span>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Voice Input */}
        <div className="p-4 border-t bg-white">
          <VoiceRecorder />
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

const MessageBubble: React.FC<{ message: Message }> = ({ message }) => {
  const isUser = message.type === 'user';
  
  const getMessageIcon = () => {
    if (isUser) return <User className="w-4 h-4" />;
    
    switch (message.functionCall?.name) {
      case 'searchProducts':
        return <Package className="w-4 h-4" />;
      case 'addToCart':
        return <ShoppingCart className="w-4 h-4" />;
      case 'getHealthRecommendations':
        return <Heart className="w-4 h-4" />;
      case 'checkout':
        return <CheckCircle className="w-4 h-4" />;
      default:
        return <Bot className="w-4 h-4" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
    >
      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
        isUser ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-600'
      }`}>
        {getMessageIcon()}
      </div>
      
      <div className={`max-w-[75%] ${isUser ? 'text-right' : 'text-left'}`}>
        <div className={`inline-block p-3 rounded-lg ${
          isUser 
            ? 'bg-blue-500 text-white' 
            : 'bg-white border border-gray-200 text-gray-800'
        }`}>
          <p className="text-sm whitespace-pre-wrap">{message.content}</p>
          
          {/* Function Call Results */}
          {message.functionCall && message.functionCall.result && (
            <div className="mt-2 pt-2 border-t border-gray-300/30">
              <FunctionCallResult result={message.functionCall.result} />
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

const FunctionCallResult: React.FC<{ result: any }> = ({ result }) => {
  if (Array.isArray(result.products)) {
    return (
      <div className="space-y-2">
        <p className="text-xs font-medium opacity-75">Found {result.products.length} products:</p>
        {result.products.slice(0, 3).map((product: any, index: number) => (
          <div key={index} className="bg-gray-100/50 p-2 rounded text-xs">
            <div className="font-medium">{product.name}</div>
            <div className="text-green-600">${product.price}</div>
          </div>
        ))}
      </div>
    );
  }

  if (result.cartItems) {
    return (
      <div className="bg-gray-100/50 p-2 rounded text-xs">
        <p className="font-medium">Cart updated!</p>
        <p>Total: ${result.total}</p>
      </div>
    );
  }

  if (result.recommendations) {
    return (
      <div className="space-y-1">
        <p className="text-xs font-medium opacity-75">Health recommendations:</p>
        {result.recommendations.slice(0, 3).map((rec: string, index: number) => (
          <div key={index} className="bg-green-100/50 p-2 rounded text-xs">
            {rec}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="bg-gray-100/50 p-2 rounded text-xs">
      {JSON.stringify(result)}
    </div>
  );
};

export default ChatWindow;
