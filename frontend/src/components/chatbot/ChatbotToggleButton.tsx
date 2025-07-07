import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Bot, X } from 'lucide-react';
import { useChatbotStore } from '../../stores/chatbotStore';

const ChatbotToggleButton: React.FC = () => {
  const { isOpen, setOpen } = useChatbotStore();

  return (
    <motion.button
      onClick={() => setOpen(!isOpen)}
      className={`flex items-center gap-2 px-3 py-2 rounded-lg font-medium transition-colors ${
        isOpen 
          ? 'bg-gray-600 hover:bg-gray-700 text-white' 
          : 'bg-yellow-400 hover:bg-yellow-500 text-blue-600'
      }`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.1 }}
    >
      {isOpen ? (
        <>
          <X className="w-4 h-4" />
          <span className="hidden sm:inline text-sm">Close</span>
        </>
      ) : (
        <>
          <Bot className="w-4 h-4" />
          <span className="hidden sm:inline text-sm">AI Help</span>
        </>
      )}
    </motion.button>
  );
};

export default ChatbotToggleButton;
