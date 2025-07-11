import { useState, useEffect } from "react";
import { MetricCard, MetricRow } from "@/components/admin/MetricCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  MessageCircle,
  Users,
  Zap,
  DollarSign,
  Clock,
  CheckCircle,
  TrendingUp,
  Activity,
  Brain,
  Database,
  Mic,
  MessageSquare,
  AlertTriangle,
  BarChart3
} from "lucide-react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { 
  mockDashboardMetrics, 
  mockChatbotActivities, 
  mockDatabaseOperations,
  mockFunctionStats,
  mockAIMetrics,
  mockRevenueData,
  mockResponseTimeData,
  getRandomMetricUpdate
} from "@/data/mockData";

export default function AdminDashboard() {
  const [metrics, setMetrics] = useState(mockDashboardMetrics);
  const [isLive, setIsLive] = useState(true);

  // Simulate real-time updates
  useEffect(() => {
    if (!isLive) return;
    
    const interval = setInterval(() => {
      setMetrics(prev => ({
        ...prev,
        activeUsers: getRandomMetricUpdate(247, 0.2),
        functionsExecuted: prev.functionsExecuted + Math.floor(Math.random() * 5),
        averageResponseTime: getRandomMetricUpdate(234, 0.15)
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, [isLive]);

  const pieData = mockFunctionStats.map((stat, index) => ({
    name: stat.functionName,
    value: stat.totalCalls,
    color: ['#004CDB', '#FFC220', '#10B981', '#F59E0B'][index % 4]
  }));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">AI Analytics Dashboard</h1>
          <p className="text-muted-foreground">Real-time monitoring of Walmart's AI chatbot performance</p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant={isLive ? "walmart" : "outline"}
            onClick={() => setIsLive(!isLive)}
            className="gap-2"
          >
            <Activity className="w-4 h-4" />
            {isLive ? "Live" : "Paused"}
          </Button>
          <Badge variant="outline" className="bg-success/10 text-success border-success">
            <div className="w-2 h-2 bg-success rounded-full mr-2 animate-pulse" />
            All Systems Operational
          </Badge>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        <MetricCard
          title="Active Users"
          value={metrics.activeUsers}
          icon={Users}
          trend={{ value: 12, direction: "up" }}
          color="primary"
        />
        <MetricCard
          title="Total Sessions"
          value={metrics.totalChatbotSessions}
          icon={MessageCircle}
          trend={{ value: 8, direction: "up" }}
          color="secondary"
        />
        <MetricCard
          title="Functions Executed"
          value={metrics.functionsExecuted}
          icon={Zap}
          trend={{ value: 15, direction: "up" }}
          color="success"
        />
        <MetricCard
          title="Revenue Generated"
          value={`$${(metrics.revenueGenerated / 1000).toFixed(0)}K`}
          icon={DollarSign}
          trend={{ value: 23, direction: "up" }}
          color="warning"
        />
        <MetricCard
          title="Avg Response Time"
          value={`${metrics.averageResponseTime}ms`}
          icon={Clock}
          trend={{ value: -5, direction: "down" }}
          color="primary"
        />
        <MetricCard
          title="Success Rate"
          value={`${metrics.successRate}%`}
          icon={CheckCircle}
          trend={{ value: 2, direction: "up" }}
          color="success"
        />
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Revenue Over Time */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Revenue Through Chatbot
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={mockRevenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip 
                  formatter={(value: number) => [`$${value.toLocaleString()}`, 'Revenue']}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#004CDB" 
                  fill="#004CDB" 
                  fillOpacity={0.1}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Function Usage Distribution */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-secondary" />
              Function Call Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => [value.toLocaleString(), 'Calls']} />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {pieData.map((entry, index) => (
                <div key={entry.name} className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: entry.color }}
                  />
                  <span className="text-sm text-muted-foreground">{entry.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Live Activity Feed */}
        <Card className="lg:col-span-2 shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-success animate-pulse" />
              Live Chatbot Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-80 overflow-y-auto">
              {mockChatbotActivities.map((activity) => (
                <div key={activity.id} className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                  <div className="flex-shrink-0">
                    {activity.isVoice ? (
                      <Mic className="w-4 h-4 text-primary" />
                    ) : (
                      <MessageSquare className="w-4 h-4 text-secondary" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-sm">{activity.userName}</span>
                      <Badge variant={activity.status === 'success' ? 'default' : 'destructive'} className="text-xs">
                        {activity.status}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {activity.responseTime}ms
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {activity.message}
                    </p>
                    {activity.functionCalled && (
                      <Badge variant="outline" className="mt-1 text-xs">
                        {activity.functionCalled}
                      </Badge>
                    )}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {new Date(activity.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* AI Performance Overview */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-primary" />
              AI Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Groq API</h4>
                <MetricRow 
                  label="Requests/sec" 
                  value={mockAIMetrics.groqApiPerformance.requestsPerSecond}
                  change={5}
                />
                <MetricRow 
                  label="Success Rate" 
                  value={`${mockAIMetrics.groqApiPerformance.successRate}%`}
                  change={1}
                />
                <MetricRow 
                  label="Latency" 
                  value={`${mockAIMetrics.groqApiPerformance.averageLatency}ms`}
                  change={-3}
                />
              </div>
              
              <div>
                <h4 className="font-medium mb-2">Voice Recognition</h4>
                <MetricRow 
                  label="Accuracy" 
                  value={`${mockAIMetrics.voiceRecognitionStats.accuracy}%`}
                  change={2}
                />
                <MetricRow 
                  label="Languages" 
                  value={mockAIMetrics.voiceRecognitionStats.languagesSupported}
                />
              </div>

              <div>
                <h4 className="font-medium mb-2">NLP Processing</h4>
                <MetricRow 
                  label="Intent Accuracy" 
                  value={`${mockAIMetrics.nlpProcessing.intentAccuracy}%`}
                  change={1}
                />
                <MetricRow 
                  label="Context Understanding" 
                  value={`${mockAIMetrics.nlpProcessing.contextUnderstanding}%`}
                  change={3}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Response Time Chart */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-warning" />
            Response Time Trends (24h)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={mockResponseTimeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip formatter={(value: number) => [`${value}ms`, 'Response Time']} />
              <Line 
                type="monotone" 
                dataKey="responseTime" 
                stroke="#FFC220" 
                strokeWidth={2}
                dot={{ fill: '#FFC220', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}