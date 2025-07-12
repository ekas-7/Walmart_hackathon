import { create } from "zustand";
import {
  ChatbotState,
  Message,
  VoiceRecording,
  FunctionCall,
} from "../types/chatbot";
import {
  searchProducts,
  getProductById,
  getDiabeticFriendlyProducts,
  addToCart,
  removeFromCart,
} from "../lib/demoData";

interface ChatbotStore extends ChatbotState {
  // Actions
  setOpen: (isOpen: boolean) => void;
  addMessage: (message: Omit<Message, "id" | "timestamp">) => void;
  setTyping: (isTyping: boolean) => void;
  setVoiceRecording: (recording: Partial<VoiceRecording>) => void;
  processUserMessage: (content: string, isVoice?: boolean) => Promise<void>;
  executeFunctionCall: (functionCall: FunctionCall) => Promise<string>;
  clearMessages: () => void;
}

export const useChatbotStore = create<ChatbotStore>((set, get) => ({
  // Initial state
  isOpen: false,
  messages: [
    {
      id: "1",
      type: "assistant",
      content:
        "Hi! I'm your AI shopping assistant. You can speak or type to add items to cart, get health recommendations, or search for products. Try saying 'Add milk to my cart' or 'Find gaming PC under $1000'!",
      timestamp: new Date(),
    },
  ],
  isTyping: false,
  voiceRecording: {
    isRecording: false,
  },

  // Actions
  setOpen: (isOpen) => set({ isOpen }),

  addMessage: (message) => {
    const newMessage: Message = {
      ...message,
      id: Date.now().toString(),
      timestamp: new Date(),
    };
    set((state) => ({
      messages: [...state.messages, newMessage],
    }));
  },

  setTyping: (isTyping) => set({ isTyping }),

  setVoiceRecording: (recording) =>
    set((state) => ({
      voiceRecording: { ...state.voiceRecording, ...recording },
    })),

  clearMessages: () =>
    set({
      messages: [
        {
          id: "1",
          type: "assistant",
          content:
            "Hi! I'm your AI shopping assistant. How can I help you today?",
          timestamp: new Date(),
        },
      ],
    }),

  processUserMessage: async (content, isVoice = false) => {
    const { addMessage, setTyping, executeFunctionCall } = get();

    // Add user message
    addMessage({
      type: "user",
      content,
      isVoice,
    });

    // Set typing indicator
    setTyping(true);

    try {
      // Call the backend API with correct endpoint
      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/api/chatbot/chat`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(localStorage.getItem("authToken")
              ? {
                  Authorization: `Bearer ${localStorage.getItem("authToken")}`,
                }
              : {}),
          },
          body: JSON.stringify({
            message: content,
            isVoice,
            context: {
              messages: get().messages.slice(-5), // Send last 5 messages for context
              timestamp: new Date().toISOString(),
            },
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("API Response:", data);

      if (data.success) {
        // Execute function call if present
        if (data.functionCall) {
          const functionResult = await executeFunctionCall(data.functionCall);
          addMessage({
            type: "assistant",
            content: `${data.message}\n\n${functionResult}`,
          });
        } else {
          addMessage({
            type: "assistant",
            content: data.message,
          });
        }
      } else {
        throw new Error(data.message || "Unknown error occurred");
      }
    } catch (error) {
      console.error("Chat error:", error);
      // Fallback to demo responses for development
      const demoResponse = generateDemoResponse(content);

      if (demoResponse.functionCall) {
        const functionResult = await executeFunctionCall(
          demoResponse.functionCall
        );
        addMessage({
          type: "assistant",
          content: `${demoResponse.message}\n\n${functionResult}`,
        });
      } else {
        addMessage({
          type: "assistant",
          content: demoResponse.message,
        });
      }
    } finally {
      setTyping(false);
    }
  },

  executeFunctionCall: async (functionCall: FunctionCall): Promise<string> => {
    console.log("Executing function:", functionCall);

    try {
      switch (functionCall.name) {
        case "addToCart": {
          const { productName, quantity = 1 } = functionCall.arguments;

          // Try to add to cart via API
          const authToken = localStorage.getItem("authToken");
          if (!authToken) {
            return `❌ Please log in to add items to your cart.`;
          }

          // First, search for the product to get its ID
          const products = searchProducts(productName);
          if (products.length === 0) {
            return `❌ Sorry, I couldn't find "${productName}" in our store.`;
          }
          const product = products[0];

          try {
            const response = await fetch(
              `${import.meta.env.VITE_API_BASE_URL}/api/user/add-to-cart`,
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  Authorization: `Bearer ${authToken}`,
                },
                body: JSON.stringify({
                  productId: product._id,
                  productName,
                  quantity,
                }),
              }
            );

            const data = await response.json();

            if (data.success) {
              return `✅ ${data.message}\n💰 Cart total: $${data.cartTotal}\n🛒 Items in cart: ${data.cartItemCount}`;
            } else {
              if (data.requiresAuth) {
                return `❌ Please log in to add items to your cart.`;
              } else if (data.suggestions) {
                const suggestionList = data.suggestions
                  .slice(0, 3)
                  .map((p) => `• ${p.name} - $${p.price}`)
                  .join("\n");
                return `❌ ${data.error}\n\n🔍 ${
                  data.message || "Here are some suggestions:"
                }\n${suggestionList}`;
              } else if (data.alternatives) {
                const altList = data.alternatives
                  .slice(0, 3)
                  .map((p) => `• ${p.name} - $${p.price}`)
                  .join("\n");
                return `❌ ${data.error}\n\n💡 ${data.message}\n${altList}`;
              } else {
                return `❌ ${data.error}`;
              }
            }
          } catch (error) {
            // Fallback to demo search if API fails
            const products = searchProducts(productName);
            if (products.length === 0) {
              return `❌ Sorry, I couldn't find "${productName}" in our store.`;
            }
            const product = products[0];
            const result = addToCart(product._id, quantity);
            if (result.success) {
              return `✅ ${result.message}\n💰 Price: $${
                product.discountedPrice || product.price
              }\n⭐ Rating: ${product.ratings} (${
                product.numOfReviews
              } reviews)\n📦 Stock: ${product.stock} available`;
            } else {
              return `❌ ${result.message}`;
            }
          }
        }

        case "searchProducts": {
          const { query, maxPrice, category, diabeticFriendly } =
            functionCall.arguments;
          const products = searchProducts(query, {
            maxPrice,
            category,
            diabeticFriendly,
          });

          if (products.length === 0) {
            return `❌ No products found for "${query}".`;
          }

          const productList = products
            .slice(0, 5)
            .map(
              (p) =>
                `• ${p.name} by ${p.brand} - $${p.discountedPrice || p.price}${
                  p.isDiabeticFriendly ? " (Diabetic-friendly)" : ""
                }\n  ${p.category} • ${p.ratings}⭐ (${p.numOfReviews} reviews)`
            )
            .join("\n\n");

          return `🛒 Found ${products.length} products:\n\n${productList}`;
        }

        case "removeFromCart": {
          const { productName } = functionCall.arguments;

          const authToken = localStorage.getItem("authToken");
          if (!authToken) {
            return `❌ Please log in to manage your cart.`;
          }

          // First, search for the product to get its ID
          const products = searchProducts(productName);
          if (products.length === 0) {
            return `❌ Sorry, I couldn't find "${productName}" in our store.`;
          }
          const product = products[0];

          try {
            const response = await fetch(
              `${import.meta.env.VITE_API_BASE_URL}/api/user/remove-from-cart`,
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  Authorization: `Bearer ${authToken}`,
                },
                body: JSON.stringify({
                  productId: product._id,
                  productName,
                }),
              }
            );

            const data = await response.json();

            if (data.success) {
              return `✅ ${data.message}\n💰 Cart total: $${data.cartTotal}\n🛒 Items in cart: ${data.cartItemCount}`;
            } else {
              if (data.requiresAuth) {
                return `❌ Please log in to manage your cart.`;
              } else if (data.currentCart && data.currentCart.length > 0) {
                const cartList = data.currentCart
                  .slice(0, 5)
                  .map(
                    (item) =>
                      `• ${item.name} (${item.quantity}x) - $${item.price}`
                  )
                  .join("\n");
                return `❌ ${data.error}\n\n🛒 Current cart:\n${cartList}`;
              } else {
                return `❌ ${data.error}`;
              }
            }
          } catch (error) {
            return `❌ Error removing item from cart. Please try again.`;
          }
        }

        case "getCartStatus": {
          const authToken = localStorage.getItem("authToken");
          if (!authToken) {
            return `❌ Please log in to view your cart.`;
          }

          try {
            const response = await fetch(
              `${import.meta.env.VITE_API_BASE_URL}/api/chatbot/cart/status`,
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  Authorization: `Bearer ${authToken}`,
                },
                body: JSON.stringify({
                  detailed: true,
                }),
              }
            );

            const data = await response.json();

            if (data.success) {
              if (data.cartItemCount === 0) {
                return `🛒 Your cart is empty. Try asking me to add some items!`;
              }

              const cartList = data.cart
                .slice(0, 10)
                .map(
                  (item) =>
                    `• ${item.name} (${item.quantity}x) - $${item.total.toFixed(
                      2
                    )}`
                )
                .join("\n");

              return `🛒 Your Cart (${data.itemCount} items):\n\n${cartList}\n\n💰 Total: $${data.cartTotal}`;
            } else {
              return `❌ ${data.error}`;
            }
          } catch (error) {
            return `❌ Error getting cart status. Please try again.`;
          }
        }

        case "getHealthRecommendations": {
          const { condition } = functionCall.arguments;

          if (condition?.toLowerCase().includes("diabet")) {
            const products = getDiabeticFriendlyProducts();
            const recommendations = products
              .slice(0, 3)
              .map(
                (p) =>
                  `• ${p.name} by ${p.brand} - $${
                    p.discountedPrice || p.price
                  } (${p.nutritionInfo?.sugar || 0}g sugar)\n  ⭐ ${
                    p.ratings
                  } • ${p.stock} in stock`
              )
              .join("\n\n");

            return `🏥 Diabetic-friendly recommendations:\n\n${recommendations}`;
          }

          return `🏥 For personalized health recommendations, please consult with a healthcare professional.`;
        }

        case "processCheckout": {
          const authToken = localStorage.getItem("authToken");
          if (!authToken) {
            return `❌ Please log in to proceed with checkout.`;
          }
          window.location.href = "/cart/success";

          return `🛒 Redirecting to checkout... Your order will be ready for payment.`;
        }

        default:
          return `❌ Unknown function: ${functionCall.name}`;
      }
    } catch (error) {
      console.error("Function execution error:", error);
      return `❌ Error executing ${functionCall.name}: ${error}`;
    }
  },
}));

// Demo response generator for development
function generateDemoResponse(message: string) {
  const lowerMessage = message.toLowerCase();

  // Add to cart patterns
  if (
    lowerMessage.includes("add") &&
    (lowerMessage.includes("cart") || lowerMessage.includes("buy"))
  ) {
    const match = lowerMessage.match(
      /add\s+(?:(\d+)\s+)?(.+?)\s+(?:to\s+cart|to\s+my\s+cart)/
    );
    if (match) {
      return {
        message: "I'll add that to your cart!",
        functionCall: {
          name: "addToCart",
          arguments: {
            productName: match[2],
            quantity: parseInt(match[1]) || 1,
          },
        },
      };
    }
  }

  // Search patterns
  if (
    lowerMessage.includes("find") ||
    lowerMessage.includes("search") ||
    lowerMessage.includes("show")
  ) {
    const priceMatch = lowerMessage.match(/under\s+\$?(\d+)/);
    const maxPrice = priceMatch ? parseInt(priceMatch[1]) : undefined;

    let query = lowerMessage;
    if (lowerMessage.includes("find")) {
      query = lowerMessage.split("find")[1] || lowerMessage;
    }
    if (lowerMessage.includes("search")) {
      query = lowerMessage.split("search")[1] || lowerMessage;
    }
    if (lowerMessage.includes("show")) {
      query = lowerMessage.split("show")[1] || lowerMessage;
    }

    query = query.replace(/under\s+\$?\d+/, "").trim();

    return {
      message: "Let me search for that!",
      functionCall: {
        name: "searchProducts",
        arguments: {
          query,
          maxPrice,
          diabeticFriendly:
            lowerMessage.includes("diabetic") ||
            lowerMessage.includes("diabetes"),
        },
      },
    };
  }

  // Health recommendations
  if (
    lowerMessage.includes("health") ||
    lowerMessage.includes("diabetic") ||
    lowerMessage.includes("diabetes")
  ) {
    return {
      message: "Here are some health-conscious recommendations:",
      functionCall: {
        name: "getHealthRecommendations",
        arguments: {
          condition: "diabetes",
        },
      },
    };
  }

  // Checkout
  if (
    lowerMessage.includes("checkout") ||
    lowerMessage.includes("pay") ||
    lowerMessage.includes("order")
  ) {
    return {
      message: "Processing checkout...",
      functionCall: {
        name: "processCheckout",
        arguments: {},
      },
    };
  }

  // Cart management
  if (
    lowerMessage.includes("cart") ||
    lowerMessage.includes("my cart") ||
    lowerMessage.includes("show cart")
  ) {
    return {
      message: "Let me show you your cart contents.",
      functionCall: {
        name: "getCartStatus",
        arguments: {
          detailed: true,
        },
      },
    };
  }

  // Default response
  return {
    message:
      "I can help you search for products, add items to your cart, get health recommendations, or assist with checkout. What would you like to do?",
  };
}
