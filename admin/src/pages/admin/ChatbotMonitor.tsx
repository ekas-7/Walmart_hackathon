import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  MessageCircle,
  Mic,
  MessageSquare,
  Filter,
  Search,
  Play,
  Pause,
  CheckCircle,
  AlertTriangle,
  Clock,
  User,
  MapPin
} from "lucide-react";
import { mockChatbotActivities, type ChatbotActivity } from "@/data/mockData";

export default function ChatbotMonitor() {
  const [activities, setActivities] = useState<ChatbotActivity[]>(mockChatbotActivities);
  const [filteredActivities, setFilteredActivities] = useState<ChatbotActivity[]>(activities);
  const [isLive, setIsLive] = useState(true);
  const [filter, setFilter] = useState<string>("all");
  const [search, setSearch] = useState("");

  // Simulate real-time updates
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      const newActivity: ChatbotActivity = {
        id: Date.now().toString(),
        userId: `user_${Math.floor(Math.random() * 1000)}`,
        userName: ['Alex Johnson', 'Maria Garcia', 'John Smith', 'Emma Wilson'][Math.floor(Math.random() * 4)],
        message: [
          'Find gluten-free bread options',
          'Add organic milk to my cart',
          'What time does the pharmacy close?',
          'Show me electronics deals',
          'Check my order delivery status'
        ][Math.floor(Math.random() * 5)],
        aiResponse: 'Processing your request...',
        functionCalled: ['searchProducts', 'addToCart', 'getStoreInfo', 'searchDeals', 'getOrderStatus'][Math.floor(Math.random() * 5)],
        timestamp: new Date(),
        responseTime: Math.floor(Math.random() * 400) + 100,
        isVoice: Math.random() > 0.6,
        status: Math.random() > 0.1 ? 'success' : 'error',
        location: ['New York, NY', 'Los Angeles, CA', 'Chicago, IL', 'Houston, TX'][Math.floor(Math.random() * 4)]
      };

      setActivities(prev => [newActivity, ...prev.slice(0, 49)]);
    }, 4000);

    return () => clearInterval(interval);
  }, [isLive]);

  // Filter activities
  useEffect(() => {
    let filtered = activities;

    if (filter !== "all") {
      filtered = filtered.filter(activity => {
        switch (filter) {
          case "voice":
            return activity.isVoice;
          case "text":
            return !activity.isVoice;
          case "success":
            return activity.status === "success";
          case "error":
            return activity.status === "error";
          default:
            return true;
        }
      });
    }

    if (search) {
      filtered = filtered.filter(activity =>
        activity.userName.toLowerCase().includes(search.toLowerCase()) ||
        activity.message.toLowerCase().includes(search.toLowerCase()) ||
        activity.functionCalled?.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFilteredActivities(filtered);
  }, [activities, filter, search]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "success":
        return <CheckCircle className="w-4 h-4 text-success" />;
      case "error":
        return <AlertTriangle className="w-4 h-4 text-destructive" />;
      default:
        return <Clock className="w-4 h-4 text-warning" />;
    }
  };

  const getResponseTimeColor = (time: number) => {
    if (time < 200) return "text-success";
    if (time < 400) return "text-warning";
    return "text-destructive";
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Chatbot Monitor</h1>
          <p className="text-muted-foreground">Real-time monitoring of AI chatbot conversations</p>
        </div>
        <Button
          variant={isLive ? "walmart" : "outline"}
          onClick={() => setIsLive(!isLive)}
          className="gap-2"
        >
          {isLive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          {isLive ? "Live" : "Paused"}
        </Button>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <MessageCircle className="w-8 h-8 text-primary" />
              <div>
                <p className="text-2xl font-bold">{activities.length}</p>
                <p className="text-sm text-muted-foreground">Total Conversations</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <Mic className="w-8 h-8 text-secondary" />
              <div>
                <p className="text-2xl font-bold">
                  {activities.filter(a => a.isVoice).length}
                </p>
                <p className="text-sm text-muted-foreground">Voice Messages</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-8 h-8 text-success" />
              <div>
                <p className="text-2xl font-bold">
                  {((activities.filter(a => a.status === 'success').length / activities.length) * 100).toFixed(1)}%
                </p>
                <p className="text-sm text-muted-foreground">Success Rate</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <Clock className="w-8 h-8 text-warning" />
              <div>
                <p className="text-2xl font-bold">
                  {Math.round(activities.reduce((acc, a) => acc + a.responseTime, 0) / activities.length)}ms
                </p>
                <p className="text-sm text-muted-foreground">Avg Response Time</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Filters & Search
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 items-center">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by user, message, or function..."
                  className="pl-10"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Messages</SelectItem>
                <SelectItem value="voice">Voice Only</SelectItem>
                <SelectItem value="text">Text Only</SelectItem>
                <SelectItem value="success">Successful</SelectItem>
                <SelectItem value="error">Errors</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Activity Feed */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageCircle className="w-5 h-5 text-primary animate-pulse" />
            Live Activity Feed ({filteredActivities.length} conversations)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 max-h-[600px] overflow-y-auto">
            {filteredActivities.map((activity) => (
              <div key={activity.id} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                <div className="flex items-start gap-4">
                  {/* Avatar & Status */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-primary" />
                    </div>
                    {getStatusIcon(activity.status)}
                  </div>

                  {/* Content */}
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-medium">{activity.userName}</span>
                      <Badge variant={activity.isVoice ? "default" : "secondary"}>
                        {activity.isVoice ? (
                          <>
                            <Mic className="w-3 h-3 mr-1" />
                            Voice
                          </>
                        ) : (
                          <>
                            <MessageSquare className="w-3 h-3 mr-1" />
                            Text
                          </>
                        )}
                      </Badge>
                      {activity.location && (
                        <Badge variant="outline" className="text-xs">
                          <MapPin className="w-3 h-3 mr-1" />
                          {activity.location}
                        </Badge>
                      )}
                      <span className={`text-sm font-mono ${getResponseTimeColor(activity.responseTime)}`}>
                        {activity.responseTime}ms
                      </span>
                    </div>

                    <div className="bg-muted/30 p-3 rounded">
                      <p className="text-sm"><strong>User:</strong> {activity.message}</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        <strong>AI:</strong> {activity.aiResponse}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      {activity.functionCalled && (
                        <Badge variant="outline" className="text-xs">
                          Function: {activity.functionCalled}
                        </Badge>
                      )}
                      <span className="text-xs text-muted-foreground">
                        {activity.timestamp.toLocaleTimeString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}