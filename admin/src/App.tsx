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
import { ChatbotSidebar } from "./components/chatbot/ChatbotSidebar";

const queryClient = new QueryClient();

// Component to conditionally render chatbot
function ConditionalChatbot({ sidebarOpen }: { sidebarOpen: boolean }) {
  const location = useLocation();
  
  if (location.pathname.startsWith('/admin')) {
    return (
      <ChatbotSidebar 
        isCollapsed={false} // Always expanded
        onToggle={() => {}} // No toggle functionality
        adminSidebarOpen={sidebarOpen} // Pass admin sidebar state
      />
    );
  }
  
  return null;
}

const App = () => {
  const [adminSidebarOpen, setAdminSidebarOpen] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/admin" element={
              <AdminLayout 
                sidebarOpen={adminSidebarOpen}
                onSidebarToggle={() => setAdminSidebarOpen(!adminSidebarOpen)}
              />
            }>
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
          
          {/* Global AI Chatbot Sidebar - only show on admin routes */}
          <ConditionalChatbot 
            sidebarOpen={adminSidebarOpen}
          />
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
