// Chatbot type definitions
export interface Message {
  id: string;
  type: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  isVoice?: boolean;
  audioUrl?: string;
  functionCall?: {
    name: string;
    arguments: Record<string, any>;
    result?: any;
  };
}

export interface VoiceRecording {
  isRecording: boolean;
  audioBlob?: Blob;
  transcript?: string;
  error?: string;
}

export interface ChatbotState {
  isOpen: boolean;
  messages: Message[];
  isTyping: boolean;
  voiceRecording: VoiceRecording;
  currentUser?: {
    id: string;
    name: string;
    healthProfile?: HealthProfile;
  };
}

export interface HealthProfile {
  conditions: string[];
  allergies: string[];
  dietaryRestrictions: string[];
  goals: string[];
}

export interface ShoppingAction {
  type: 'add_to_cart' | 'remove_from_cart' | 'search_products' | 'checkout' | 'get_recommendations';
  params: Record<string, any>;
}

export interface FunctionCall {
  name: string;
  arguments: Record<string, any>;
}

export interface ChatResponse {
  message: string;
  functionCall?: FunctionCall;
  suggestions?: string[];
}

// Demo product data interface
export interface DemoProduct {
  _id: string;
  name: string;
  description: string;
  price: number;
  discountedPrice?: number;
  stock: number;
  category: string;
  brand: string;
  images: Array<{
    _id: string;
    public_id: string;
    url: string;
  }>;
  ratings: number;
  numOfReviews: number;
  reviews: any[];
  isFeatured: boolean;
  createdAt: string;
  // Legacy support for existing functionality
  isDiabeticFriendly?: boolean;
  nutritionInfo?: {
    sugar: number;
    carbs: number;
    fiber: number;
  };
}

export interface ProductsResponse {
  success: boolean;
  count: number;
  totalProducts: number;
  totalPages: number;
  currentPage: number;
  products: DemoProduct[];
}

// Additional interfaces for complete implementation
export interface ConversationMemory {
  userPreferences: {
    dietaryRestrictions?: string[];
    favoriteCategories?: string[];
    budgetRange?: { min: number; max: number };
    previousPurchases?: string[];
  };
  currentSession: {
    searchHistory: string[];
    cartInteractions: string[];
    lastIntent?: string;
  };
}

export interface VoiceInput {
  transcript: string;
  confidence: number;
  isFinal: boolean;
}

export interface GroqResponse {
  content: string;
  functionCall?: {
    name: string;
    arguments: Record<string, any>;
  };
}

// Function definitions for LLM
export interface FunctionDefinition {
  name: string;
  description: string;
  parameters: {
    type: string;
    properties: Record<string, any>;
    required: string[];
  };
}

// E-commerce action argument types
export interface SearchProductsArgs {
  query: string;
  category?: string;
  priceRange?: { min: number; max: number };
  filters?: Record<string, any>;
}

export interface AddToCartArgs {
  productId?: string;
  productName?: string;
  quantity?: number;
  budget?: number;
}

export interface GetHealthRecommendationsArgs {
  condition?: string;
  dietary_restrictions?: string[];
  budget?: number;
}

export interface CheckoutArgs {
  paymentMethod?: string;
  deliveryAddress?: string;
  deliveryTime?: string;
}

export interface GetCartStatusArgs {
  detailed?: boolean;
}

export interface GetOrderHistoryArgs {
  limit?: number;
  status?: string;
}

// API Response types
export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  image: string;
  inStock: boolean;
  rating?: number;
  healthTags?: string[];
}

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Cart {
  items: CartItem[];
  total: number;
  itemCount: number;
}

export interface HealthRecommendation {
  type: 'product' | 'category' | 'tip';
  title: string;
  description: string;
  products?: Product[];
  reason: string;
}
