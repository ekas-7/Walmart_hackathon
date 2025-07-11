import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  BarChart3,
  MessageCircle,
  Database,
  Users,
  Brain,
  TrendingUp,
  Settings,
  Menu,
  X,
  Zap,
  Activity,
  ShoppingCart,
  Star
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const sidebarItems = [
  { icon: BarChart3, label: "Dashboard", path: "/admin" },
  { icon: MessageCircle, label: "Chatbot Monitor", path: "/admin/chatbot" },
  { icon: Database, label: "DB Operations", path: "/admin/database" },
  { icon: Users, label: "User Analytics", path: "/admin/users" },
  { icon: Brain, label: "AI Performance", path: "/admin/ai" },
  { icon: TrendingUp, label: "Business Intel", path: "/admin/business" },
  { icon: Settings, label: "Settings", path: "/admin/settings" }
];

interface AdminSidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

export function AdminSidebar({ isOpen, onToggle }: AdminSidebarProps) {
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === "/admin") {
      return location.pathname === "/admin";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={onToggle}
        />
      )}
      
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-50 h-full bg-card border-r border-border transition-all duration-300",
          "flex flex-col shadow-elegant",
          // Dock behavior: collapsed by default, expanded when opened
          isOpen ? "w-64" : "w-16"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className={cn("flex items-center gap-3", !isOpen && "hidden")}>
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <Star className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-foreground">Walmart AI</h2>
              <p className="text-xs text-muted-foreground">Admin Panel</p>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggle}
            className="flex-shrink-0"
          >
            {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200",
                  "hover:bg-accent hover:text-accent-foreground",
                  active && "bg-primary text-primary-foreground shadow-md",
                  !isOpen && "justify-center"
                )}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <span className={cn(
                  "font-medium",
                  !isOpen && "hidden"
                )}>
                  {item.label}
                </span>
                {active && (
                  <div className="w-2 h-2 bg-secondary rounded-full ml-auto animate-pulse-glow" />
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Status Indicator */}
        <div className="p-4 border-t border-border">
          <div className={cn(
            "flex items-center gap-3 px-3 py-2 rounded-lg bg-success/10",
            !isOpen && "hidden"
          )}>
            <Activity className="w-4 h-4 text-success animate-pulse" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-success">System Online</p>
              <p className="text-xs text-muted-foreground">All services running</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}