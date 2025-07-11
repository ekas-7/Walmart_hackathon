import { useState } from "react";
import { Outlet } from "react-router-dom";
import { AdminSidebar } from "./AdminSidebar";
import { AdminHeader } from "./AdminHeader";

interface AdminLayoutProps {
  chatbotCollapsed?: boolean;
}

export function AdminLayout({ chatbotCollapsed = true }: AdminLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-dashboard">
      <AdminSidebar 
        isOpen={!sidebarOpen} 
        onToggle={() => setSidebarOpen(!sidebarOpen)} 
      />
      
      {/* Main content - adjusted for both admin sidebar and chatbot sidebar */}
      <div className={`w-full transition-all duration-300 ${
        chatbotCollapsed 
          ? 'ml-20 lg:ml-80' // Admin (16+64px) + Chatbot collapsed (16+16px) 
          : 'ml-24 lg:ml-96' // Admin (16+64px) + Chatbot expanded (16+80px)
      }`}>
        <AdminHeader onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}