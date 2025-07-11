import { useState } from "react";
import { Outlet } from "react-router-dom";
import { AdminSidebar } from "./AdminSidebar";
import { AdminHeader } from "./AdminHeader";

interface AdminLayoutProps {
  chatbotCollapsed?: boolean;
  sidebarOpen?: boolean;
  onSidebarToggle?: () => void;
}

export function AdminLayout({ chatbotCollapsed = false, sidebarOpen: externalSidebarOpen, onSidebarToggle }: AdminLayoutProps) {
  const [internalSidebarOpen, setInternalSidebarOpen] = useState(false);
  
  // Use external state if provided, otherwise use internal state
  const sidebarOpen = externalSidebarOpen !== undefined ? externalSidebarOpen : internalSidebarOpen;
  const handleSidebarToggle = onSidebarToggle || (() => setInternalSidebarOpen(!internalSidebarOpen));

  // Calculate margins based on AdminSidebar state (ignore chatbot collapsed state for now)
  const getMainContentMargin = () => {
    if (sidebarOpen) {
      // AdminSidebar is expanded (w-64 = 256px always) + ChatbotSidebar (w-80 = 320px)
      return 'ml-96 lg:ml-[36rem]'; // 384px mobile, 576px desktop
    } else {
      // AdminSidebar is collapsed (w-16 mobile, w-64 desktop) + ChatbotSidebar (w-80 = 320px)
      return 'ml-96 lg:ml-[36rem]'; // 384px mobile, 576px desktop (same because admin sidebar is still 64px on lg)
    }
  };

  return (
    <div className="min-h-screen bg-gradient-dashboard">
      <AdminSidebar 
        isOpen={sidebarOpen} 
        onToggle={handleSidebarToggle} 
      />
      
      {/* Main content - adjusted for both admin sidebar and chatbot sidebar */}
      <div className={`w-full transition-all duration-300 ${getMainContentMargin()}`}>
        <AdminHeader onMenuClick={handleSidebarToggle} />
        
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}