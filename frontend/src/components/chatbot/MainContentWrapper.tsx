import React from 'react';
import { motion } from 'framer-motion';
import { useChatbotStore } from '../../stores/chatbotStore';
import LeftSidebarChatbot from './LeftSidebarChatbot';

interface MainContentWrapperProps {
  children: React.ReactNode;
}

const MainContentWrapper: React.FC<MainContentWrapperProps> = ({ children }) => {
  const { isOpen } = useChatbotStore();

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Left Sidebar Chatbot */}
      <LeftSidebarChatbot />
      
      {/* Main Content Area */}
      <motion.div
        animate={{
          marginLeft: isOpen ? '392px' : '0px', // 384px sidebar + 16px margin
          borderRadius: isOpen ? '12px' : '0px',
        }}
        transition={{
          type: "tween",
          duration: 0.10,
          ease: "easeInOut"
        }}
        className="flex-1 min-h-screen bg-white overflow-hidden"
      >
        {children}
      </motion.div>
    </div>
  );
};

export default MainContentWrapper;
