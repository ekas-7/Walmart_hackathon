import { useState } from "react";
import { Outlet } from "react-router-dom";
import { AdminSidebar } from "./AdminSidebar";
import { AdminHeader } from "./AdminHeader";

interface AdminLayoutProps {
  chatbotCollapsed?: boolean;
}

export function AdminLayout({ chatbotCollapsed = false }: AdminLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-dashboard">
      <AdminSidebar 
        isOpen={sidebarOpen} 
        onToggle={() => setSidebarOpen(!sidebarOpen)} 
      />
      
      {/* Main content - adjusted for both admin sidebar and chatbot sidebar */}
      <div className={`w-full transition-all duration-300 ${
        chatbotCollapsed 
          ? 'ml-32 lg:ml-80' // Admin (64px) + Chatbot collapsed (64px) = 128px mobile, Admin (256px) + Chatbot (64px) = 320px desktop
          : 'ml-96 lg:ml-[36rem]' // Admin (64px) + Chatbot expanded (320px) = 384px mobile, Admin (256px) + Chatbot (320px) = 576px desktop
      }`}>
        <AdminHeader onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}