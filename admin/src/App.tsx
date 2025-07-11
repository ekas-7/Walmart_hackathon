import { useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { AdminLayout } from "./components/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ChatbotMonitor from "./pages/admin/ChatbotMonitor";
import DatabaseOperations from "./pages/admin/DatabaseOperations";
import { FloatingChatbot } from "./components/chatbot/FloatingChatbot";

const queryClient = new QueryClient();

// Component to conditionally render chatbot
function ConditionalChatbot() {
  const location = useLocation();
  
  if (location.pathname.startsWith('/admin')) {
    return <FloatingChatbot />;
  }
  
  return null;
}

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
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
            <Route path="*" element={<NotFound />} />
          </Routes>
          
          {/* Permanent AI Chatbot Sidebar - always visible on admin routes */}
          <ConditionalChatbot />
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
