import { useState } from "react";
import { Outlet } from "react-router-dom";
import { AdminSidebar } from "./AdminSidebar";
import { AdminHeader } from "./AdminHeader";

export function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-dashboard">
      {/* AdminSidebar as dock - dockable/collapsible */}
      <AdminSidebar 
        isOpen={sidebarOpen} 
        onToggle={() => setSidebarOpen(!sidebarOpen)} 
      />
      
      {/* Main content - with permanent chatbot sidebar space reserved (mr-80 = 320px) */}
      <div className={`w-full transition-all duration-300 mr-80 ${
        sidebarOpen 
          ? 'ml-64' // Admin expanded (256px)
          : 'ml-16' // Admin collapsed (64px)
      }`}>
        <AdminHeader onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}