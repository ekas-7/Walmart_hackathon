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
          description: 'Quantity to add (default: 1)',
          minimum: 1
        },
        budget: {
          type: 'number',
          description: 'User budget constraint for the product',
          minimum: 0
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
    brand: 'Great Value',
    category: 'dairy',
    description: 'Fresh organic whole milk',
    healthTags: ['organic'],
    diabeticFriendly: false,
    image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&h=400&fit=crop'
  },
  {
    id: '2',
    name: 'Sugar-Free Greek Yogurt',
    price: 5.99,
    brand: 'Chobani',
    category: 'dairy',
    description: 'Protein-rich sugar-free Greek yogurt',
    healthTags: ['sugar-free', 'high-protein'],
    diabeticFriendly: true,
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=400&fit=crop'
  },
  {
    id: '3',
    name: 'Gaming Laptop - RTX 4060',
    price: 899.99,
    brand: 'ASUS',
    category: 'electronics',
    description: 'High-performance gaming laptop with RTX 4060',
    healthTags: [],
    diabeticFriendly: false,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop'
  },
  {
    id: '4',
    name: 'Almond Flour Bread',
    price: 6.99,
    brand: 'Keto King',
    category: 'bakery',
    description: 'Low-carb almond flour bread',
    healthTags: ['low-carb', 'gluten-free'],
    diabeticFriendly: true,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop'
  },
  {
    id: '5',
    name: 'Stevia Natural Sweetener',
    price: 8.99,
    brand: 'Truvia',
    category: 'pantry',
    description: 'Zero-calorie natural stevia sweetener',
    healthTags: ['zero-calorie', 'natural'],
    diabeticFriendly: true,
    image: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400&h=400&fit=crop'
  },
  {
    id: '6',
    name: 'ASUS Gaming Mouse',
    price: 79.99,
    brand: 'ASUS',
    category: 'electronics',
    description: 'High-precision wireless gaming mouse with RGB lighting',
    healthTags: [],
    diabeticFriendly: false,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop'
  },
  {
    id: '7',
    name: 'Wireless Gaming Mouse',
    price: 59.99,
    brand: 'ASUS',
    category: 'electronics',
    description: 'Ergonomic wireless gaming mouse with customizable buttons',
    healthTags: [],
    diabeticFriendly: false,
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400&h=400&fit=crop'
  }
];

export const ChatbotController = {
  // Main chat processing endpoint
  processMessage: async (req, res) => {
    console.log('=== CHATBOT REQUEST START ===');
    console.log('Request body:', JSON.stringify(req.body, null, 2));
    console.log('Request headers:', req.headers);
    
    try {
      const { message, isVoice = false, context = {} } = req.body;

      if (!message) {
        console.log('ERROR: No message provided');
        return res.status(400).json({
          success: false,
          error: 'Message is required'
        });
      }

      console.log('Processing message:', { message, isVoice, hasContext: !!context.messages });

      // Check if Groq API key is available
      if (!process.env.GROQ_API_KEY) {
        console.log('ERROR: GROQ_API_KEY not found in environment variables');
        return res.status(200).json({
          success: true,
          message: "I'm currently in demo mode. I can still help you with basic shopping tasks! Try asking me to search for products or add items to cart.",
          fallback: true
        });
      }

      // Build conversation context from frontend
      const conversationHistory = context.messages || [];
      const userMemory = context.userMemory || {};

      // Build conversation context
      const systemPrompt = `You are a helpful AI shopping assistant for Walmart. You can help users:
1. Search for products
2. Add/remove items to/from cart
3. Get health-conscious recommendations (especially for diabetes, allergies, etc.)
4. Process checkout
5. Provide shopping advice

Be conversational, helpful, and proactive. When users mention health conditions or dietary needs, prioritize their health and suggest appropriate products. Always be clear about what actions you're taking.

${isVoice ? 'Note: This message was sent via voice input.' : ''}

Current user preferences: ${JSON.stringify(userMemory)}`;

      const messages = [
        { role: 'system', content: systemPrompt },
        ...conversationHistory.slice(-8).map(msg => ({
          role: msg.type === 'user' ? 'user' : 'assistant',
          content: msg.content
        })),
        { role: 'user', content: message }
      ];

      console.log('Messages to send to Groq:', messages.length);
      console.log('Calling Groq API with model: llama-3.3-70b-versatile');

      // Call Groq API with function calling
      const completion = await groq.chat.completions.create({
        messages,
        model: 'llama-3.3-70b-versatile', // Use tool-capable model that definitely supports function calling
        tools: FUNCTION_DEFINITIONS.map(func => ({
          type: 'function',
          function: func
        })),
        tool_choice: 'auto',
        temperature: 0.7,
      });

      const response = completion.choices[0].message;
      console.log('Groq API response received');
      console.log('Response content:', response.content);
      console.log('Tool calls:', response.tool_calls);

      // Check if LLM wants to call a function
      if (response.tool_calls && response.tool_calls.length > 0) {
        const toolCall = response.tool_calls[0];
        const functionName = toolCall.function.name;
        
        let functionArgs;
        try {
          functionArgs = JSON.parse(toolCall.function.arguments);
        } catch (parseError) {
          console.error('Function arguments parsing error:', parseError);
          console.error('Raw arguments:', toolCall.function.arguments);
          
          // Fallback response when function parsing fails
          return res.json({
            success: true,
            message: `I understand you want to ${functionName.replace(/([A-Z])/g, ' $1').toLowerCase()}, but I had trouble processing the request. Could you please try again with more specific details?`,
            fallback: true
          });
        }

        console.log('Function call detected:', { functionName, functionArgs });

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
      console.log('Sending regular text response');
      res.json({
        success: true,
        message: response.content
      });

    } catch (error) {
      console.error('=== CHATBOT ERROR ===');
      console.error('Error message:', error.message);
      console.error('Error stack:', error.stack);
      console.error('Error details:', error);
      
      // Provide helpful fallback responses based on error type
      let fallbackMessage = "I'm having trouble connecting to my AI service right now. ";
      
      if (error.message?.includes('API')) {
        fallbackMessage += "But I can still help you with basic shopping tasks! Try asking me to search for products or add items to cart.";
      } else if (error.message?.includes('network')) {
        fallbackMessage += "Please check your connection and try again.";
      } else if (error.message?.includes('model')) {
        fallbackMessage += "There seems to be an issue with the AI model. Let me try a simpler approach.";
      } else {
        fallbackMessage += "Let me try a different approach. What can I help you find today?";
      }

      res.status(200).json({ // Use 200 to avoid frontend errors
        success: true,
        message: fallbackMessage,
        fallback: true,
        errorType: error.message
      });
    } finally {
      console.log('=== CHATBOT REQUEST END ===');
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

      console.log('Add to cart request:', { productName, productId, quantity, userId });

      if (!userId) {
        return res.json({
          success: false,
          error: 'Please log in to add items to your cart',
          requiresAuth: true
        });
      }

      // Find product from demo data (in production, this would be from your Product collection)
      let product;
      if (productId) {
        product = DEMO_PRODUCTS.find(p => p.id === productId);
      } else if (productName) {
        // Flexible product matching
        product = DEMO_PRODUCTS.find(p => 
          p.name.toLowerCase().includes(productName.toLowerCase()) ||
          productName.toLowerCase().includes(p.name.toLowerCase().split(' ')[0])
        );
      }

      if (!product) {
        // Suggest similar products
        const suggestions = DEMO_PRODUCTS.filter(p => {
          const searchTerms = productName.toLowerCase().split(' ');
          return searchTerms.some(term => 
            p.name.toLowerCase().includes(term) || 
            p.description.toLowerCase().includes(term) ||
            p.category.toLowerCase().includes(term)
          );
        }).slice(0, 3);

        return res.json({
          success: false,
          error: `Product "${productName}" not found`,
          suggestions: suggestions.length > 0 ? suggestions : DEMO_PRODUCTS.slice(0, 3),
          message: suggestions.length > 0 ? 
            `I couldn't find "${productName}", but here are similar products:` :
            `I couldn't find "${productName}". Here are some popular products:`
        });
      }

      // Check budget constraint
      if (budget && product.price > budget) {
        const alternatives = DEMO_PRODUCTS
          .filter(p => p.price <= budget && p.category === product.category)
          .slice(0, 3);

        return res.json({
          success: false,
          error: `${product.name} costs $${product.price}, which exceeds your budget of $${budget}`,
          alternatives,
          message: alternatives.length > 0 ? "Here are some alternatives within your budget:" : "No alternatives found within budget."
        });
      }

      // Get user and update cart
      const user = await UserModel.findById(userId);
      if (!user) {
        return res.json({
          success: false,
          error: 'User not found',
          requiresAuth: true
        });
      }

      // Check if product already exists in cart
      const existingCartItem = user.cart.find(item => 
        item.productId?.toString() === product.id || 
        item.productName === product.name
      );

      if (existingCartItem) {
        // Update quantity
        existingCartItem.quantity += quantity;
        existingCartItem.total = existingCartItem.price * existingCartItem.quantity;
      } else {
        // Add new item to cart
        user.cart.push({
          productId: product.id,
          productName: product.name,
          price: product.price,
          quantity,
          total: product.price * quantity,
          image: product.image || null,
          brand: product.brand || 'Demo Brand',
          category: product.category
        });
      }

      await user.save();

      // Calculate cart total
      const cartTotal = user.cart.reduce((sum, item) => sum + (item.total || item.price * item.quantity), 0);

      res.json({
        success: true,
        message: `Added ${quantity} x ${product.name} to your cart`,
        cartItem: {
          productId: product.id,
          name: product.name,
          price: product.price,
          quantity: existingCartItem ? existingCartItem.quantity : quantity,
          total: product.price * (existingCartItem ? existingCartItem.quantity : quantity)
        },
        cartTotal: cartTotal.toFixed(2),
        cartItemCount: user.cart.length
      });

    } catch (error) {
      console.error('Add to cart error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to add product to cart',
        details: error.message
      });
    }
  },

  // Remove from cart function
  removeFromCart: async (req, res) => {
    try {
      const { productName, productId, quantity } = req.body;
      const userId = req.user?.id;

      console.log('Remove from cart request:', { productName, productId, quantity, userId });

      if (!userId) {
        return res.json({
          success: false,
          error: 'Please log in to manage your cart',
          requiresAuth: true
        });
      }

      // Get user
      const user = await UserModel.findById(userId);
      if (!user) {
        return res.json({
          success: false,
          error: 'User not found',
          requiresAuth: true
        });
      }

      // Find cart item to remove
      let cartItemIndex = -1;
      let removedItem = null;

      if (productId) {
        cartItemIndex = user.cart.findIndex(item => 
          item.productId?.toString() === productId
        );
      } else if (productName) {
        cartItemIndex = user.cart.findIndex(item => 
          item.productName?.toLowerCase().includes(productName.toLowerCase()) ||
          productName.toLowerCase().includes(item.productName?.toLowerCase())
        );
      }

      if (cartItemIndex === -1) {
        return res.json({
          success: false,
          error: `Product "${productName || productId}" not found in your cart`,
          currentCart: user.cart.map(item => ({
            name: item.productName,
            quantity: item.quantity,
            price: item.price
          }))
        });
      }

      removedItem = user.cart[cartItemIndex];

      if (quantity && quantity > 0 && quantity < removedItem.quantity) {
        // Reduce quantity
        user.cart[cartItemIndex].quantity -= quantity;
        user.cart[cartItemIndex].total = user.cart[cartItemIndex].price * user.cart[cartItemIndex].quantity;
        
        await user.save();

        // Calculate cart total
        const cartTotal = user.cart.reduce((sum, item) => sum + (item.total || item.price * item.quantity), 0);

        res.json({
          success: true,
          message: `Reduced ${quantity} x ${removedItem.productName} from your cart`,
          remainingQuantity: user.cart[cartItemIndex].quantity,
          cartTotal: cartTotal.toFixed(2),
          cartItemCount: user.cart.length
        });
      } else {
        // Remove entire item
        user.cart.splice(cartItemIndex, 1);
        
        await user.save();

        // Calculate cart total
        const cartTotal = user.cart.reduce((sum, item) => sum + (item.total || item.price * item.quantity), 0);

        res.json({
          success: true,
          message: `Removed ${removedItem.productName} from your cart`,
          removedItem: {
            name: removedItem.productName,
            quantity: removedItem.quantity,
            price: removedItem.price
          },
          cartTotal: cartTotal.toFixed(2),
          cartItemCount: user.cart.length
        });
      }

    } catch (error) {
      console.error('Remove from cart error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to remove product from cart',
        details: error.message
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
  },

  // Get cart status function
  getCartStatus: async (req, res) => {
    try {
      const userId = req.user?.id;
      const { detailed = false } = req.body;

      console.log('Get cart status request:', { userId, detailed });

      if (!userId) {
        return res.json({
          success: false,
          error: 'Please log in to view your cart',
          requiresAuth: true
        });
      }

      // Get user with cart
      const user = await UserModel.findById(userId);
      if (!user) {
        return res.json({
          success: false,
          error: 'User not found',
          requiresAuth: true
        });
      }

      // Calculate cart total and item count
      const cartTotal = user.cart.reduce((sum, item) => sum + (item.total || item.price * item.quantity), 0);
      const itemCount = user.cart.reduce((sum, item) => sum + item.quantity, 0);

      if (detailed) {
        res.json({
          success: true,
          cart: user.cart.map(item => ({
            productId: item.productId,
            name: item.productName,
            price: item.price,
            quantity: item.quantity,
            total: item.total || item.price * item.quantity,
            category: item.category
          })),
          cartTotal: cartTotal.toFixed(2),
          itemCount,
          cartItemCount: user.cart.length
        });
      } else {
        res.json({
          success: true,
          cartTotal: cartTotal.toFixed(2),
          itemCount,
          cartItemCount: user.cart.length,
          hasItems: user.cart.length > 0
        });
      }

    } catch (error) {
      console.error('Get cart status error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to get cart status',
        details: error.message
      });
    }
  },

  // Simple test endpoint for debugging
  testEndpoint: async (req, res) => {
    console.log('Test endpoint hit!');
    console.log('Request body:', req.body);
    
    res.json({
      success: true,
      message: "Test endpoint working! Server is responding correctly.",
      timestamp: new Date().toISOString(),
      receivedData: req.body
    });
  }
};
