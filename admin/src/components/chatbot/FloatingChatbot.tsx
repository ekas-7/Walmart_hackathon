import { useState, useRef, useEffect } from "react";
import {
  Send,
  Bot,
  User,
  Loader2,
  Mic,
  MicOff,
  MessageCircle,
  X,
  Minimize2,
} from "lucide-react";
import { useChatbot } from "@/hooks/useChatbot";

interface Message {
  id: string;
  content: string;
  role: "user" | "assistant";
  timestamp: Date;
  toolCalls?: any[];
}

// Markdown formatting component
const MarkdownText = ({ text }: { text: string }) => {
  const formatText = (text: string) => {
    // Split by code blocks first to preserve them
    const codeBlockRegex = /```([\s\S]*?)```/g;
    const codeBlocks: string[] = [];
    let tempText = text.replace(codeBlockRegex, (match, code) => {
      codeBlocks.push(code);
      return `__CODE_BLOCK_${codeBlocks.length - 1}__`;
    });

    // Split by inline code to preserve them
    const inlineCodeRegex = /`([^`]+)`/g;
    const inlineCodes: string[] = [];
    tempText = tempText.replace(inlineCodeRegex, (match, code) => {
      inlineCodes.push(code);
      return `__INLINE_CODE_${inlineCodes.length - 1}__`;
    });

    // Process other markdown
    const parts = tempText.split(
      /(\*\*[^*]+\*\*|\*[^*]+\*|__[^_]+__|_[^_]+_|~~[^~]+~~)/g
    );

    return parts.map((part, index) => {
      // Handle code block placeholders
      if (part.startsWith("__CODE_BLOCK_")) {
        const blockIndex = parseInt(
          part.match(/__CODE_BLOCK_(\d+)__/)?.[1] || "0"
        );
        return (
          <div
            key={index}
            className="my-2 p-2 bg-gray-800 rounded text-gray-100 text-xs font-mono overflow-x-auto"
          >
            <pre>{codeBlocks[blockIndex]}</pre>
          </div>
        );
      }

      // Handle inline code placeholders
      if (part.startsWith("__INLINE_CODE_")) {
        const codeIndex = parseInt(
          part.match(/__INLINE_CODE_(\d+)__/)?.[1] || "0"
        );
        return (
          <code
            key={index}
            className="px-1 py-0.5 bg-gray-200 dark:bg-gray-700 rounded text-xs font-mono"
          >
            {inlineCodes[codeIndex]}
          </code>
        );
      }

      // Handle other formatting
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={index}>{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith("__") && part.endsWith("__")) {
        return <strong key={index}>{part.slice(2, -2)}</strong>;
      }
      if (
        part.startsWith("*") &&
        part.endsWith("*") &&
        !part.startsWith("**")
      ) {
        return <em key={index}>{part.slice(1, -1)}</em>;
      }
      if (
        part.startsWith("_") &&
        part.endsWith("_") &&
        !part.startsWith("__")
      ) {
        return <em key={index}>{part.slice(1, -1)}</em>;
      }
      if (part.startsWith("~~") && part.endsWith("~~")) {
        return <del key={index}>{part.slice(2, -2)}</del>;
      }

      return part;
    });
  };

  const processText = (text: string) => {
    // Handle line breaks and paragraphs
    const paragraphs = text.split("\n\n");

    return paragraphs.map((paragraph, pIndex) => {
      if (paragraph.trim() === "") return null;

      const lines = paragraph.split("\n");
      const processedLines = lines.map((line, lIndex) => {
        // Handle headers
        if (line.startsWith("### ")) {
          return (
            <h3 key={lIndex} className="font-semibold text-sm mt-2 mb-1">
              {line.slice(4)}
            </h3>
          );
        }
        if (line.startsWith("## ")) {
          return (
            <h2 key={lIndex} className="font-semibold text-sm mt-2 mb-1">
              {line.slice(3)}
            </h2>
          );
        }
        if (line.startsWith("# ")) {
          return (
            <h1 key={lIndex} className="font-bold text-sm mt-2 mb-1">
              {line.slice(2)}
            </h1>
          );
        }

        // Handle bullet points
        if (line.match(/^\s*[-*+]\s/)) {
          const content = line.replace(/^\s*[-*+]\s/, "");
          return (
            <li key={lIndex} className="ml-4 mb-1 list-disc">
              {formatText(content)}
            </li>
          );
        }

        // Handle numbered lists
        if (line.match(/^\s*\d+\.\s/)) {
          const content = line.replace(/^\s*\d+\.\s/, "");
          return (
            <li key={lIndex} className="ml-4 mb-1 list-decimal">
              {formatText(content)}
            </li>
          );
        }

        // Handle blockquotes
        if (line.startsWith("> ")) {
          return (
            <blockquote
              key={lIndex}
              className="border-l-2 border-gray-300 pl-2 italic text-gray-600 dark:text-gray-400 my-1"
            >
              {formatText(line.slice(2))}
            </blockquote>
          );
        }

        // Regular text
        return (
          <span key={lIndex}>
            {formatText(line)}
            {lIndex < lines.length - 1 && <br />}
          </span>
        );
      });

      return (
        <div key={pIndex} className="mb-2">
          {processedLines}
        </div>
      );
    });
  };

  return <div className="text-xs leading-relaxed">{processText(text)}</div>;
};

const useVoiceRecognition = ({ onResult }: { onResult: () => void }) => ({
  transcript: "",
  isListening: false,
  isSupported: true,
  startListening: () => console.log("Start listening"),
  stopListening: () => console.log("Stop listening"),
  toggleListening: () => console.log("Toggle listening"),
});

export default function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content:
        "Hello! I'm your AI assistant. I can help you with information about the admin panel, user analytics, system performance, and more. How can I assist you today?",
      role: "assistant",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { sendMessage } = useChatbot();
  const {
    transcript,
    isListening,
    isSupported,
    startListening,
    stopListening,
    toggleListening,
  } = useVoiceRecognition({ onResult: () => {} });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (transcript && transcript !== input) {
      setInput(transcript);
    }
  }, [transcript]);

  const handleSendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: input,
      role: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await sendMessage(input);

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        content:
          response.content ||
          "I apologize, but I encountered an issue processing your request.",
        role: "assistant",
        timestamp: new Date(),
        toolCalls: response.toolCalls,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Error sending message:", error);

      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: "I apologize, but I encountered an error. Please try again.",
        role: "assistant",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      <div className="fixed bottom-6 right-6 z-50">
        {!isOpen ? (
          <button
            onClick={() => setIsOpen(true)}
            className="w-14 h-14 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
          >
            <MessageCircle className="w-6 h-6 text-white" />
          </button>
        ) : (
          <div className="w-[30vw] h-[70vh] bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-2xl flex flex-col overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-3 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Online
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-7 h-7 rounded hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 p-3 overflow-y-auto">
              <div className="space-y-3">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-2 max-w-full ${
                      message.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    {message.role === "assistant" && (
                      <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Bot className="w-3 h-3 text-white" />
                      </div>
                    )}

                    <div
                      className={`rounded-lg px-3 py-2 max-w-[400px] break-words ${
                        message.role === "user"
                          ? "bg-blue-500 text-white ml-auto"
                          : "bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                      }`}
                    >
                      {message.role === "assistant" ? (
                        <MarkdownText text={message.content} />
                      ) : (
                        <p className="text-xs leading-relaxed">
                          {message.content}
                        </p>
                      )}
                      {message.toolCalls && message.toolCalls.length > 0 && (
                        <div className="mt-1 text-xs opacity-70">
                          Used tools:{" "}
                          {message.toolCalls
                            .map((tc) => tc.function?.name)
                            .join(", ")}
                        </div>
                      )}
                      <div className="text-xs opacity-50 mt-1">
                        {message.timestamp.toLocaleTimeString()}
                      </div>
                    </div>

                    {message.role === "user" && (
                      <div className="w-6 h-6 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <User className="w-3 h-3 text-gray-600 dark:text-gray-300" />
                      </div>
                    )}
                  </div>
                ))}

                {isLoading && (
                  <div className="flex gap-2 justify-start">
                    <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Bot className="w-3 h-3 text-white" />
                    </div>
                    <div className="bg-gray-100 dark:bg-gray-700 rounded-lg px-3 py-2 flex items-center gap-2">
                      <Loader2 className="w-3 h-3 animate-spin" />
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        Thinking...
                      </span>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Input */}
            <div className="p-3 border-t border-gray-200 dark:border-gray-700">
              <div className="flex gap-2 items-center">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask me anything..."
                  disabled={isLoading}
                  className="flex-1 text-xs px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!input.trim() || isLoading}
                  className="w-8 h-8 flex-shrink-0 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 dark:disabled:bg-gray-600 rounded-md flex items-center justify-center text-white transition-colors"
                >
                  <Send className="w-3 h-3" />
                </button>
                {isSupported && (
                  <button
                    onClick={isListening ? stopListening : startListening}
                    className={`w-8 h-8 flex-shrink-0 rounded-md flex items-center justify-center transition-colors ${
                      isListening
                        ? "bg-red-500 hover:bg-red-600 text-white"
                        : "border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700"
                    }`}
                    title={
                      isListening ? "Stop voice input" : "Start voice input"
                    }
                    disabled={isLoading}
                  >
                    {isListening ? (
                      <MicOff className="w-3 h-3" />
                    ) : (
                      <Mic className="w-3 h-3" />
                    )}
                  </button>
                )}
              </div>
              {isListening && (
                <div className="mt-2 text-xs text-gray-500 dark:text-gray-400 flex items-center gap-2">
                  <Loader2 className="w-2 h-2 animate-spin" /> Listening...
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
