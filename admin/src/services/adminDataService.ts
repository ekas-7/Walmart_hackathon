// Service to provide admin panel data to the chatbot
import { 
  generateDashboardMetrics, 
  generateChatbotActivities, 
  generateFunctionCallStats,
  generateUserAnalytics,
  generateBusinessMetrics 
} from '@/data/mockData';

export const getAdminPanelData = async (metricType: string = 'overview') => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const dashboardMetrics = generateDashboardMetrics();
  const functionStats = generateFunctionCallStats();
  const userAnalytics = generateUserAnalytics();
  const businessMetrics = generateBusinessMetrics();

  if (metricType === 'detailed') {
    return {
      ...dashboardMetrics,
      functionCallStats: functionStats,
      userBehavior: userAnalytics,
      businessIntelligence: businessMetrics,
      systemHealth: {
        uptime: '99.97%',
        errorRate: '0.03%',
        memoryUsage: '67.2%',
        cpuUsage: '45.8%'
      }
    };
  }

  return dashboardMetrics;
};

export const getUserAnalytics = async (analyticsType: string = 'activity') => {
  await new Promise(resolve => setTimeout(resolve, 300));
  
  const userAnalytics = generateUserAnalytics();
  
  switch (analyticsType) {
    case 'behavior':
      return {
        shoppingPatterns: userAnalytics.shoppingPatterns,
        preferredCategories: userAnalytics.preferredCategories,
        averageSessionDuration: userAnalytics.averageSessionDuration,
        bounceRate: '23.4%',
        pagesPerSession: 4.7
      };
    
    case 'conversion':
      return {
        conversionRate: '3.2%',
        cartAbandonmentRate: '68.5%',
        averageOrderValue: '$89.43',
        returningCustomerRate: '42.1%'
      };
    
    default:
      return {
        activeUsers: userAnalytics.activeUsers,
        totalSessions: userAnalytics.totalSessions,
        newUsers: userAnalytics.newUsers,
        topTrafficSources: userAnalytics.topTrafficSources
      };
  }
};

export const getSystemPerformance = async (component: string = 'all') => {
  await new Promise(resolve => setTimeout(resolve, 400));
  
  const baseMetrics = {
    aiMetrics: {
      averageResponseTime: 245,
      successRate: 94.7,
      totalRequests: 2847293,
      bandwidth: '2.4GB/hour',
      modelAccuracy: '94.2%',
      tokensProcessed: 4892847
    },
    databaseMetrics: {
      queryPerformance: 12,
      connectionPool: '87/100',
      dataGrowth: '+2.3% daily',
      backupStatus: 'Healthy',
      indexOptimization: '96.8%'
    },
    apiMetrics: {
      uptime: '99.97%',
      latency: 89,
      requestsPerSecond: 847,
      errorRate: '0.03%',
      throughput: '12.4K req/min'
    }
  };

  switch (component) {
    case 'ai':
      return { aiMetrics: baseMetrics.aiMetrics };
    case 'database':
      return { databaseMetrics: baseMetrics.databaseMetrics };
    case 'api':
      return { apiMetrics: baseMetrics.apiMetrics };
    default:
      return baseMetrics;
  }
};