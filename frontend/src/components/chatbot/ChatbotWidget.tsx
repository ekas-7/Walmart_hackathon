import React from 'react';
import ChatBubble from './ChatBubble';
import ChatWindow from './ChatWindow';

const ChatbotWidget: React.FC = () => {
  return (
    <>
      <ChatWindow />
      <ChatBubble />
    </>
  );
};

export default ChatbotWidget;
