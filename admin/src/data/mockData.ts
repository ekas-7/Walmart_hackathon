// Mock data for the Walmart AI Admin Dashboard

export interface DashboardMetrics {
  totalChatbotSessions: number;
  activeUsers: number;
  functionsExecuted: number;
  revenueGenerated: number;
  averageResponseTime: number;
  successRate: number;
}

export interface ChatbotActivity {
  id: string;
  userId: string;
  userName: string;
  message: string;
  aiResponse: string;
  functionCalled?: string;
  timestamp: Date;
  responseTime: number;
  isVoice: boolean;
  status: 'success' | 'error' | 'pending';
  location?: string;
}

export interface DatabaseOperation {
  id: string;
  operation: 'CREATE' | 'READ' | 'UPDATE' | 'DELETE';
  collection: 'products' | 'users' | 'orders' | 'analytics';
  executionTime: number;
  timestamp: Date;
  triggeredBy: 'chatbot' | 'admin' | 'user';
  details: Record<string, any>;
  status: 'success' | 'error';
}

export interface FunctionCallStats {
  functionName: string;
  totalCalls: number;
  successRate: number;
  averageExecutionTime: number;
  errorTypes: Record<string, number>;
  trending: 'up' | 'down' | 'stable';
}

export interface AIModelMetrics {
  groqApiPerformance: {
    requestsPerSecond: number;
    averageLatency: number;
    successRate: number;
    tokensProcessed: number;
  };
  voiceRecognitionStats: {
    accuracy: number;
    languagesSupported: number;
    accentsRecognized: number;
    noiseReduction: number;
  };
  nlpProcessing: {
    intentAccuracy: number;
    entityExtraction: number;
    contextUnderstanding: number;
    emotionDetection: number;
  };
}

// Mock Dashboard Metrics
export const mockDashboardMetrics: DashboardMetrics = {
  totalChatbotSessions: 15847,
  activeUsers: 247,
  functionsExecuted: 8932,
  revenueGenerated: 284750,
  averageResponseTime: 234,
  successRate: 97.8
};

// Mock Real-time Activity Feed
export const mockChatbotActivities: ChatbotActivity[] = [
  {
    id: '1',
    userId: 'user_789',
    userName: 'Sarah Chen',
    message: 'Find me organic vegetables for diabetics',
    aiResponse: 'I found 12 diabetes-friendly organic vegetables. Would you like me to add some to your cart?',
    functionCalled: 'searchProducts',
    timestamp: new Date(Date.now() - 2000),
    responseTime: 187,
    isVoice: false,
    status: 'success',
    location: 'Dallas, TX'
  },
  {
    id: '2',
    userId: 'user_456',
    userName: 'Mike Rodriguez',
    message: 'Add 2 avocados to my cart',
    aiResponse: 'Added 2 Organic Hass Avocados ($3.98) to your cart. Your total is now $27.43.',
    functionCalled: 'addToCart',
    timestamp: new Date(Date.now() - 5000),
    responseTime: 143,
    isVoice: true,
    status: 'success',
    location: 'Phoenix, AZ'
  },
  {
    id: '3',
    userId: 'user_123',
    userName: 'Jennifer Kim',
    message: 'What are the store hours for pickup?',
    aiResponse: 'Your local Walmart at 123 Main St offers pickup from 8 AM to 8 PM, 7 days a week.',
    functionCalled: 'getStoreInfo',
    timestamp: new Date(Date.now() - 8000),
    responseTime: 298,
    isVoice: false,
    status: 'success',
    location: 'Seattle, WA'
  },
  {
    id: '4',
    userId: 'user_891',
    userName: 'David Thompson',
    message: 'Find the best deals on electronics',
    aiResponse: 'I found several electronics deals for you. The Samsung 55" TV is 30% off at $429.99.',
    functionCalled: 'searchDeals',
    timestamp: new Date(Date.now() - 12000),
    responseTime: 412,
    isVoice: true,
    status: 'success',
    location: 'Miami, FL'
  },
  {
    id: '5',
    userId: 'user_567',
    userName: 'Lisa Anderson',
    message: 'Check my order status',
    aiResponse: 'Error retrieving order information. Please try again.',
    functionCalled: 'getOrderStatus',
    timestamp: new Date(Date.now() - 15000),
    responseTime: 1200,
    isVoice: false,
    status: 'error',
    location: 'Chicago, IL'
  }
];

// Mock Database Operations
export const mockDatabaseOperations: DatabaseOperation[] = [
  {
    id: 'db_1',
    operation: 'CREATE',
    collection: 'orders',
    executionTime: 23,
    timestamp: new Date(Date.now() - 1000),
    triggeredBy: 'chatbot',
    details: { orderId: 'ORD_789123', userId: 'user_789', total: 47.82 },
    status: 'success'
  },
  {
    id: 'db_2',
    operation: 'UPDATE',
    collection: 'products',
    executionTime: 8,
    timestamp: new Date(Date.now() - 3000),
    triggeredBy: 'admin',
    details: { productId: 'PROD_456', field: 'inventory', newValue: 150 },
    status: 'success'
  },
  {
    id: 'db_3',
    operation: 'READ',
    collection: 'users',
    executionTime: 12,
    timestamp: new Date(Date.now() - 4500),
    triggeredBy: 'chatbot',
    details: { userId: 'user_456', query: 'preferences' },
    status: 'success'
  }
];

// Mock Function Call Statistics
export const mockFunctionStats: FunctionCallStats[] = [
  {
    functionName: 'searchProducts',
    totalCalls: 2847,
    successRate: 96.8,
    averageExecutionTime: 187,
    errorTypes: { 'timeout': 12, 'not_found': 8, 'invalid_query': 5 },
    trending: 'up'
  },
  {
    functionName: 'addToCart',
    totalCalls: 1934,
    successRate: 98.2,
    averageExecutionTime: 143,
    errorTypes: { 'inventory_error': 7, 'price_mismatch': 3 },
    trending: 'up'
  },
  {
    functionName: 'getOrderStatus',
    totalCalls: 876,
    successRate: 94.1,
    averageExecutionTime: 298,
    errorTypes: { 'order_not_found': 15, 'api_error': 8 },
    trending: 'stable'
  },
  {
    functionName: 'getStoreInfo',
    totalCalls: 654,
    successRate: 99.1,
    averageExecutionTime: 89,
    errorTypes: { 'location_error': 2 },
    trending: 'down'
  }
];

// Mock AI Model Performance
export const mockAIMetrics: AIModelMetrics = {
  groqApiPerformance: {
    requestsPerSecond: 847,
    averageLatency: 234,
    successRate: 99.7,
    tokensProcessed: 2847293
  },
  voiceRecognitionStats: {
    accuracy: 97.8,
    languagesSupported: 15,
    accentsRecognized: 45,
    noiseReduction: 89.2
  },
  nlpProcessing: {
    intentAccuracy: 94.6,
    entityExtraction: 92.1,
    contextUnderstanding: 88.9,
    emotionDetection: 76.4
  }
};

// Revenue and business metrics
export const mockRevenueData = [
  { time: '00:00', revenue: 12400, orders: 45 },
  { time: '04:00', revenue: 8900, orders: 32 },
  { time: '08:00', revenue: 23400, orders: 89 },
  { time: '12:00', revenue: 34700, orders: 124 },
  { time: '16:00', revenue: 28900, orders: 98 },
  { time: '20:00', revenue: 31200, orders: 112 },
  { time: '24:00', revenue: 18600, orders: 67 }
];

export const mockResponseTimeData = [
  { time: '00:00', responseTime: 245 },
  { time: '04:00', responseTime: 189 },
  { time: '08:00', responseTime: 267 },
  { time: '12:00', responseTime: 298 },
  { time: '16:00', responseTime: 234 },
  { time: '20:00', responseTime: 203 },
  { time: '24:00', responseTime: 221 }
];

// Function to simulate real-time data updates
export function getRandomMetricUpdate(baseValue: number, volatility: number = 0.1): number {
  const change = (Math.random() - 0.5) * 2 * volatility;
  return Math.max(0, Math.floor(baseValue * (1 + change)));
}

// Generator functions for the chatbot service
export function generateDashboardMetrics(): DashboardMetrics {
  return {
    totalChatbotSessions: getRandomMetricUpdate(mockDashboardMetrics.totalChatbotSessions),
    activeUsers: getRandomMetricUpdate(mockDashboardMetrics.activeUsers),
    functionsExecuted: getRandomMetricUpdate(mockDashboardMetrics.functionsExecuted),
    revenueGenerated: getRandomMetricUpdate(mockDashboardMetrics.revenueGenerated),
    averageResponseTime: getRandomMetricUpdate(mockDashboardMetrics.averageResponseTime),
    successRate: Math.min(100, getRandomMetricUpdate(mockDashboardMetrics.successRate, 0.02))
  };
}

export function generateChatbotActivities(): ChatbotActivity[] {
  return mockChatbotActivities.map(activity => ({
    ...activity,
    timestamp: new Date(Date.now() - Math.random() * 30000) // Random timestamp within last 30 seconds
  }));
}

export function generateFunctionCallStats(): FunctionCallStats[] {
  return mockFunctionStats.map(stat => ({
    ...stat,
    totalCalls: getRandomMetricUpdate(stat.totalCalls),
    successRate: Math.min(100, getRandomMetricUpdate(stat.successRate, 0.01)),
    averageExecutionTime: getRandomMetricUpdate(stat.averageExecutionTime)
  }));
}

export function generateUserAnalytics() {
  return {
    activeUsers: getRandomMetricUpdate(247),
    totalSessions: getRandomMetricUpdate(15847),
    newUsers: getRandomMetricUpdate(1247),
    topTrafficSources: ['Direct', 'Google', 'Social Media', 'Email'],
    shoppingPatterns: {
      peakHours: '12:00-14:00, 19:00-21:00',
      averageCartValue: '$89.43',
      categoryPreferences: ['Grocery', 'Electronics', 'Home & Garden']
    },
    preferredCategories: ['Grocery (45%)', 'Electronics (23%)', 'Home (18%)', 'Fashion (14%)'],
    averageSessionDuration: '8m 42s'
  };
}

export function generateBusinessMetrics() {
  return {
    totalRevenue: getRandomMetricUpdate(284750),
    conversionRate: 3.2,
    topProducts: [
      { name: 'Organic Bananas', sales: 1247 },
      { name: 'Samsung 55" TV', sales: 892 },
      { name: 'Instant Pot', sales: 745 }
    ],
    categoryPerformance: {
      grocery: { revenue: 125400, growth: '+12%' },
      electronics: { revenue: 98700, growth: '+8%' },
      home: { revenue: 60650, growth: '+15%' }
    }
  };
}