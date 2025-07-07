import React from 'react';
import FloatingChatBubble from './FloatingChatBubble';
import ChatWindow from './ChatWindow';

const ChatbotContainer: React.FC = () => {
  return (
    <>
      <FloatingChatBubble />
      <ChatWindow />
    </>
  );
};

export default ChatbotContainer;
