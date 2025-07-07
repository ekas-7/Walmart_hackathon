import Groq from 'groq-sdk';
import ProductModel from '../models/ProductModel.js';
import UserModel from '../models/UserModel.js';

// Initialize Groq client (you'll need to add GROQ_API_KEY to your .env)
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// Function definitions for Groq function calling
const FUNCTION_DEFINITIONS = [
  {
    name: 'searchProducts',
    description: 'Search for products in the store based on user query, price range, category, and health requirements',
    parameters: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'The search query for products (e.g., "milk", "gaming laptop", "organic vegetables")'
        },
        category: {
          type: 'string',
          description: 'Product category filter (e.g., "electronics", "food", "clothing")'
        },
        maxPrice: {
          type: 'number',
          description: 'Maximum price filter'
        },
        minPrice: {
          type: 'number',
          description: 'Minimum price filter'
        },
        diabeticFriendly: {
          type: 'boolean',
          description: 'Filter for diabetic-friendly products'
        },
        healthTags: {
          type: 'array',
          items: { type: 'string' },
          description: 'Health-related tags (e.g., "low-sugar", "organic", "gluten-free")'
        }
      },
      required: ['query']
    }
  },
  {
    name: 'addToCart',
    description: 'Add a product to the user\'s shopping cart',
    parameters: {
      type: 'object',
      properties: {
        productName: {
          type: 'string',
          description: 'Name of the product to add to cart'
        },
        productId: {
          type: 'string',
          description: 'Product ID if known'
        },
        quantity: {
          type: 'number',
          description: 'Quantity to add (default: 1)'
        },
        budget: {
          type: 'number',
          description: 'User budget constraint for the product'
        }
      },
      required: ['productName']
    }
  },
  {
    name: 'removeFromCart',
    description: 'Remove a product from the user\'s shopping cart',
    parameters: {
      type: 'object',
      properties: {
        productName: {
          type: 'string',
          description: 'Name of the product to remove'
        },
        productId: {
          type: 'string',
          description: 'Product ID if known'
        }
      },
      required: ['productName']
    }
  },
  {
    name: 'getHealthRecommendations',
    description: 'Get health-conscious product recommendations based on medical conditions or dietary needs',
    parameters: {
      type: 'object',
      properties: {
        condition: {
          type: 'string',
          description: 'Health condition (e.g., "diabetes", "hypertension", "celiac")'
        },
        dietaryRestrictions: {
          type: 'array',
          items: { type: 'string' },
          description: 'Dietary restrictions (e.g., "gluten-free", "vegan", "low-sodium")'
        },
        budget: {
          type: 'number',
          description: 'Budget constraint for recommendations'
        }
      }
    }
  },
  {
    name: 'processCheckout',
    description: 'Process checkout for the user\'s cart',
    parameters: {
      type: 'object',
      properties: {
        paymentMethod: {
          type: 'string',
          description: 'Payment method (e.g., "credit_card", "paypal", "apple_pay")'
        },
        deliveryAddress: {
          type: 'string',
          description: 'Delivery address'
        },
        deliveryTime: {
          type: 'string',
          description: 'Preferred delivery time'
        }
      }
    }
  },
  {
    name: 'getCartStatus',
    description: 'Get current cart contents and total',
    parameters: {
      type: 'object',
      properties: {
        detailed: {
          type: 'boolean',
          description: 'Whether to include detailed product information'
        }
      }
    }
  }
];

// Demo product data for development
const DEMO_PRODUCTS = [
  {
    id: '1',
    name: 'Organic Whole Milk',
    price: 4.99,
    category: 'dairy',
    description: 'Fresh organic whole milk',
    healthTags: ['organic'],
    diabeticFriendly: false
  },
  {
    id: '2',
    name: 'Sugar-Free Greek Yogurt',
    price: 5.99,
    category: 'dairy',
    description: 'Protein-rich sugar-free Greek yogurt',
    healthTags: ['sugar-free', 'high-protein'],
    diabeticFriendly: true
  },
  {
    id: '3',
    name: 'Gaming Laptop - RTX 4060',
    price: 899.99,
    category: 'electronics',
    description: 'High-performance gaming laptop with RTX 4060',
    healthTags: [],
    diabeticFriendly: false
  },
  {
    id: '4',
    name: 'Almond Flour Bread',
    price: 6.99,
    category: 'bakery',
    description: 'Low-carb almond flour bread',
    healthTags: ['low-carb', 'gluten-free'],
    diabeticFriendly: true
  },
  {
    id: '5',
    name: 'Stevia Natural Sweetener',
    price: 8.99,
    category: 'pantry',
    description: 'Zero-calorie natural stevia sweetener',
    healthTags: ['zero-calorie', 'natural'],
    diabeticFriendly: true
  }
];

export const ChatbotController = {
  // Main chat processing endpoint
  processMessage: async (req, res) => {
    try {
      const { message, conversationHistory = [], userMemory = {} } = req.body;

      if (!message) {
        return res.status(400).json({
          success: false,
          error: 'Message is required'
        });
      }

      // Build conversation context
      const systemPrompt = `You are a helpful AI shopping assistant for Walmart. You can help users:
1. Search for products
2. Add/remove items to/from cart
3. Get health-conscious recommendations (especially for diabetes, allergies, etc.)
4. Process checkout
5. Provide shopping advice

Be conversational, helpful, and proactive. When users mention health conditions or dietary needs, prioritize their health and suggest appropriate products. Always be clear about what actions you're taking.

Current user preferences: ${JSON.stringify(userMemory)}`;

      const messages = [
        { role: 'system', content: systemPrompt },
        ...conversationHistory.slice(-8).map(msg => ({
          role: msg.type === 'user' ? 'user' : 'assistant',
          content: msg.content
        })),
        { role: 'user', content: message }
      ];

      // Call Groq API with function calling
      const completion = await groq.chat.completions.create({
        messages,
        model: 'llama3-groq-70b-8192-tool-use-preview', // Use tool-capable model
        tools: FUNCTION_DEFINITIONS.map(func => ({
          type: 'function',
          function: func
        })),
        tool_choice: 'auto',
        temperature: 0.7,
        max_tokens: 1024
      });

      const response = completion.choices[0].message;

      // Check if LLM wants to call a function
      if (response.tool_calls && response.tool_calls.length > 0) {
        const toolCall = response.tool_calls[0];
        const functionName = toolCall.function.name;
        const functionArgs = JSON.parse(toolCall.function.arguments);

        return res.json({
          success: true,
          message: response.content || `I'll ${functionName.replace(/([A-Z])/g, ' $1').toLowerCase()} for you.`,
          functionCall: {
            name: functionName,
            arguments: functionArgs
          }
        });
      }

      // Regular text response
      res.json({
        success: true,
        message: response.content
      });

    } catch (error) {
      console.error('Chatbot error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to process message',
        message: "I'm sorry, I encountered an error. Please try again."
      });
    }
  },

  // Voice transcription endpoint using Groq's Whisper
  transcribeAudio: async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          error: 'Audio file is required'
        });
      }

      if (!process.env.GROQ_API_KEY) {
        return res.status(500).json({
          success: false,
          error: 'Groq API key not configured'
        });
      }

      // Create form data for Groq's transcription API
      const formData = new FormData();
      
      // Convert buffer to blob for the form data
      const audioBlob = new Blob([req.file.buffer], { 
        type: req.file.mimetype || 'audio/wav' 
      });
      
      formData.append('file', audioBlob, 'audio.wav');
      formData.append('model', 'whisper-large-v3');
      formData.append('language', 'en');
      formData.append('response_format', 'json');

      // Call Groq's transcription API directly
      const response = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
        },
        body: formData
      });

      if (!response.ok) {
        const errorData = await response.text();
        console.error('Groq transcription error:', errorData);
        throw new Error(`Groq API error: ${response.status}`);
      }

      const transcriptionData = await response.json();

      res.json({
        success: true,
        transcript: transcriptionData.text || '',
        language: transcriptionData.language || 'en',
        duration: transcriptionData.duration || null
      });

    } catch (error) {
      console.error('Transcription error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to transcribe audio',
        details: error.message
      });
    }
  },

  // Product search function
  searchProducts: async (req, res) => {
    try {
      const { query, category, maxPrice, minPrice, diabeticFriendly, healthTags } = req.body;

      // For demo, use hardcoded products
      // In production, this would query your actual product database
      let products = [...DEMO_PRODUCTS];

      // Apply filters
      if (query) {
        const searchTerm = query.toLowerCase();
        products = products.filter(p => 
          p.name.toLowerCase().includes(searchTerm) ||
          p.description.toLowerCase().includes(searchTerm) ||
          p.category.toLowerCase().includes(searchTerm)
        );
      }

      if (category) {
        products = products.filter(p => p.category.toLowerCase() === category.toLowerCase());
      }

      if (maxPrice) {
        products = products.filter(p => p.price <= maxPrice);
      }

      if (minPrice) {
        products = products.filter(p => p.price >= minPrice);
      }

      if (diabeticFriendly) {
        products = products.filter(p => p.diabeticFriendly);
      }

      if (healthTags && healthTags.length > 0) {
        products = products.filter(p => 
          healthTags.some(tag => p.healthTags.includes(tag))
        );
      }

      res.json({
        success: true,
        products,
        total: products.length
      });

    } catch (error) {
      console.error('Search error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to search products'
      });
    }
  },

  // Add to cart function
  addToCart: async (req, res) => {
    try {
      const { productName, productId, quantity = 1, budget } = req.body;
      const userId = req.user?.id;

      if (!userId) {
        return res.status(401).json({
          success: false,
          error: 'User authentication required'
        });
      }

      // Find product
      let product;
      if (productId) {
        product = DEMO_PRODUCTS.find(p => p.id === productId);
      } else if (productName) {
        product = DEMO_PRODUCTS.find(p => 
          p.name.toLowerCase().includes(productName.toLowerCase())
        );
      }

      if (!product) {
        return res.json({
          success: false,
          error: `Product "${productName}" not found`,
          suggestions: DEMO_PRODUCTS
            .filter(p => p.name.toLowerCase().includes(productName.toLowerCase().split(' ')[0]))
            .slice(0, 3)
        });
      }

      // Check budget constraint
      if (budget && product.price > budget) {
        return res.json({
          success: false,
          error: `Product price $${product.price} exceeds budget $${budget}`,
          alternatives: DEMO_PRODUCTS
            .filter(p => p.price <= budget && p.category === product.category)
            .slice(0, 3)
        });
      }

      // For demo purposes, simulate adding to cart
      // In production, you'd update the user's cart in the database
      const cartItem = {
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity,
        total: product.price * quantity
      };

      res.json({
        success: true,
        message: `Added ${quantity} x ${product.name} to cart`,
        cartItem,
        cartTotal: product.price * quantity
      });

    } catch (error) {
      console.error('Add to cart error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to add product to cart'
      });
    }
  },

  // Remove from cart function
  removeFromCart: async (req, res) => {
    try {
      const { productName, productId } = req.body;
      const userId = req.user?.id;

      if (!userId) {
        return res.status(401).json({
          success: false,
          error: 'User authentication required'
        });
      }

      // For demo purposes
      res.json({
        success: true,
        message: `Removed ${productName} from cart`
      });

    } catch (error) {
      console.error('Remove from cart error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to remove product from cart'
      });
    }
  },

  // Health recommendations function
  getHealthRecommendations: async (req, res) => {
    try {
      const { condition, dietaryRestrictions, budget } = req.body;

      let recommendations = [];

      if (condition && condition.toLowerCase().includes('diabet')) {
        recommendations = DEMO_PRODUCTS.filter(p => p.diabeticFriendly);
      } else {
        // General health recommendations
        recommendations = DEMO_PRODUCTS.filter(p => 
          p.healthTags.length > 0 || p.diabeticFriendly
        );
      }

      if (budget) {
        recommendations = recommendations.filter(p => p.price <= budget);
      }

      const tips = [];
      if (condition && condition.toLowerCase().includes('diabet')) {
        tips.push(
          "Choose foods with low glycemic index",
          "Look for sugar-free and low-carb options",
          "Read nutrition labels carefully for hidden sugars"
        );
      }

      res.json({
        success: true,
        recommendations: recommendations.slice(0, 5),
        tips,
        condition: condition || 'general health'
      });

    } catch (error) {
      console.error('Health recommendations error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to get health recommendations'
      });
    }
  },

  // Checkout processing function
  processCheckout: async (req, res) => {
    try {
      const { paymentMethod, deliveryAddress, deliveryTime } = req.body;
      const userId = req.user?.id;

      if (!userId) {
        return res.status(401).json({
          success: false,
          error: 'User authentication required'
        });
      }

      // For demo purposes, simulate checkout
      const orderId = `WM${Date.now()}`;

      res.json({
        success: true,
        message: 'Checkout processed successfully',
        orderId,
        estimatedDelivery: '2-3 business days',
        paymentMethod: paymentMethod || 'default',
        qrCode: `https://chart.googleapis.com/chart?chs=200x200&cht=qr&chl=Order:${orderId}`
      });

    } catch (error) {
      console.error('Checkout error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to process checkout'
      });
    }
  },

  // Demo endpoints
  getDemoProducts: (req, res) => {
    res.json({
      success: true,
      products: DEMO_PRODUCTS
    });
  },

  simulateCartAction: (req, res) => {
    const { action, productId } = req.body;
    
    res.json({
      success: true,
      message: `Simulated ${action} for product ${productId}`,
      demo: true
    });
  }
};
