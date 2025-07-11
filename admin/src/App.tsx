import { useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { AdminLayout } from "./components/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ChatbotMonitor from "./pages/admin/ChatbotMonitor";
import DatabaseOperations from "./pages/admin/DatabaseOperations";
import { ChatbotSidebar } from "./components/chatbot/ChatbotSidebar";

const queryClient = new QueryClient();

const App = () => {
  const [chatbotCollapsed, setChatbotCollapsed] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <div className="flex min-h-screen">
            {/* AI Chatbot Sidebar */}
            <ChatbotSidebar 
              isCollapsed={chatbotCollapsed}
              onToggle={() => setChatbotCollapsed(!chatbotCollapsed)}
            />
            
            {/* Main Content */}
            <div 
              className={`flex-1 transition-all duration-300 ${
                chatbotCollapsed ? 'ml-16' : 'ml-80'
              }`}
            >
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<AdminDashboard />} />
                  <Route path="chatbot" element={<ChatbotMonitor />} />
                  <Route path="database" element={<DatabaseOperations />} />
                  <Route path="users" element={<AdminDashboard />} />
                  <Route path="ai" element={<AdminDashboard />} />
                  <Route path="business" element={<AdminDashboard />} />
                  <Route path="settings" element={<AdminDashboard />} />
                </Route>
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </div>
          </div>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
