import React from "react";
import { motion } from "framer-motion";
import { MessageCircle, X, Bot } from "lucide-react";
import { useChatbotStore } from "../../stores/chatbotStore";

const FloatingChatBubble: React.FC = () => {
  const { isOpen, setOpen } = useChatbotStore();

  return (
    <>
      {/* Floating Chat Bubble */}
      <motion.div
        className="fixed bottom-6 right-6 z-50"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 20,
          delay: 0.5,
        }}
      >
        <motion.button
          onClick={() => setOpen(!isOpen)}
          className={`w-16 h-16 rounded-full shadow-lg flex items-center justify-center text-white relative overflow-hidden ${
            isOpen
              ? "bg-red-500 hover:bg-red-600"
              : "bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
          }`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
          {/* Animated Background */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500"
            animate={{
              scale: isOpen ? 0 : [1, 1.2, 1],
              opacity: isOpen ? 0 : [0.5, 0.8, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: isOpen ? 0 : Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Icon with Animation */}
          <motion.div
            initial={false}
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {isOpen ? (
              <X className="w-6 h-6 z-10 relative" />
            ) : (
              <MessageCircle className="w-6 h-6 z-10 relative" />
            )}
          </motion.div>

          {/* Pulse Ring */}
          {!isOpen && (
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-white/30"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.5, 0, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          )}
        </motion.button>

        {/* Notification Badge */}
        <AnimatedNotificationBadge />
      </motion.div>

      {/* Tooltip */}
      {!isOpen && <ChatTooltip />}
    </>
  );
};

const AnimatedNotificationBadge: React.FC = () => {
  const [showBadge, setShowBadge] = React.useState(true);

  React.useEffect(() => {
    // Hide badge after 10 seconds
    const timer = setTimeout(() => setShowBadge(false), 10000);
    return () => clearTimeout(timer);
  }, []);

  if (!showBadge) return null;

  return (
    <motion.div
      className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center"
      initial={{ scale: 0 }}
      animate={{ scale: [0, 1.2, 1] }}
      exit={{ scale: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="w-2 h-2 bg-white rounded-full"
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 1,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </motion.div>
  );
};

const ChatTooltip: React.FC = () => {
  const [isVisible, setIsVisible] = React.useState(false);

  React.useEffect(() => {
    // Show tooltip after 3 seconds, hide after 8 seconds
    const showTimer = setTimeout(() => setIsVisible(true), 3000);
    const hideTimer = setTimeout(() => setIsVisible(false), 8000);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <motion.div
      className="absolute bottom-20 right-0 bg-white rounded-lg shadow-xl p-4 max-w-xs border border-gray-200"
      initial={{ opacity: 0, y: 10, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.8 }}
      transition={{ duration: 0.3 }}
    >
      {/* Arrow */}
      <div className="absolute bottom-[-8px] right-6 w-4 h-4 bg-white border-r border-b border-gray-200 transform rotate-45" />

      {/* Content */}
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
          <Bot className="w-4 h-4 text-white" />
        </div>
        <div className="flex-1">
          <h4 className="font-semibold text-gray-900 text-sm">SparkShop</h4>
          <p className="text-xs text-gray-600 mt-1">
            Try voice commands like "Add milk to cart" or "Find gaming laptops
            under $1000"
          </p>
        </div>
      </div>

      {/* Voice Indicator */}
      <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-100">
        <div className="flex items-center gap-1">
          <div className="w-1 h-3 bg-blue-500 rounded animate-pulse" />
          <div
            className="w-1 h-2 bg-blue-400 rounded animate-pulse"
            style={{ animationDelay: "0.1s" }}
          />
          <div
            className="w-1 h-4 bg-blue-500 rounded animate-pulse"
            style={{ animationDelay: "0.2s" }}
          />
          <div
            className="w-1 h-2 bg-blue-400 rounded animate-pulse"
            style={{ animationDelay: "0.3s" }}
          />
        </div>
        <span className="text-xs text-gray-500">Voice enabled</span>
      </div>
    </motion.div>
  );
};

export default FloatingChatBubble;
