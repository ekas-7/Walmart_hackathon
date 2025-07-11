import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Star, BarChart3, Database, Users, Brain, MessageCircle, ArrowRight } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-dashboard">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center">
              <img
              src="/walmart.png"
              alt="Walmart Logo"
              className="w-12 h-12 object-contain rounded-2xl"
              style={{ background: "transparent" }}
              />
            </div>
            <h1 className="text-5xl font-bold text-foreground">Wal-Koro AI</h1>
          </div>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Advanced AI Chatbot Analytics Dashboard for E-commerce Operations
          </p>
          <Link to="/admin">
            <Button variant="walmart" size="xl" className="gap-2">
              Access Admin Panel
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          <Card className="shadow-card hover:shadow-glow transition-all duration-300 group">
            <CardContent className="pt-6">
              <BarChart3 className="w-12 h-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-2">Real-Time Analytics</h3>
              <p className="text-muted-foreground">
                Monitor AI chatbot performance, user interactions, and business metrics in real-time
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-card hover:shadow-glow transition-all duration-300 group">
            <CardContent className="pt-6">
              <MessageCircle className="w-12 h-12 text-secondary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-2">Chatbot Monitor</h3>
              <p className="text-muted-foreground">
                Live feed of conversations, function calls, and voice interactions with customers
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-card hover:shadow-glow transition-all duration-300 group">
            <CardContent className="pt-6">
              <Database className="w-12 h-12 text-success mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-2">Database Operations</h3>
              <p className="text-muted-foreground">
                Track MongoDB operations, query performance, and data integrity metrics
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-card hover:shadow-glow transition-all duration-300 group">
            <CardContent className="pt-6">
              <Users className="w-12 h-12 text-warning mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-2">User Analytics</h3>
              <p className="text-muted-foreground">
                Analyze customer behavior, preferences, and interaction patterns
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-card hover:shadow-glow transition-all duration-300 group">
            <CardContent className="pt-6">
              <Brain className="w-12 h-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-2">AI Performance</h3>
              <p className="text-muted-foreground">
                Monitor Groq API metrics, NLP processing, and voice recognition accuracy
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-card hover:shadow-glow transition-all duration-300 group">
            <CardContent className="pt-6">
              <Star className="w-12 h-12 text-secondary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-2">Business Intelligence</h3>
              <p className="text-muted-foreground">
                Revenue tracking, conversion rates, and predictive analytics insights
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-16">
          <div className="bg-card rounded-xl p-8 shadow-card max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">Powered by Advanced AI</h2>
            <p className="text-muted-foreground mb-6">
              Our dashboard leverages cutting-edge machine learning, real-time analytics, 
              and advanced data visualization to provide unprecedented insights into 
              your AI chatbot operations.
            </p>
            <div className="flex items-center justify-center gap-8 text-sm text-muted-foreground">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">99.7%</div>
                <div>Uptime</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-success">247ms</div>
                <div>Avg Response</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-secondary">15K+</div>
                <div>Daily Sessions</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
