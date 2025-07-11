import { ReactNode } from "react";
import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: number;
    direction: "up" | "down";
    label?: string;
  };
  subtitle?: string;
  color?: "primary" | "secondary" | "success" | "warning" | "destructive";
  loading?: boolean;
  className?: string;
}

export function MetricCard({
  title,
  value,
  icon: Icon,
  trend,
  subtitle,
  color = "primary",
  loading = false,
  className
}: MetricCardProps) {
  const colorClasses = {
    primary: "text-primary bg-primary/10",
    secondary: "text-secondary bg-secondary/10", 
    success: "text-success bg-success/10",
    warning: "text-warning bg-warning/10",
    destructive: "text-destructive bg-destructive/10"
  };

  const trendColor = trend?.direction === "up" ? "text-success" : "text-destructive";
  const TrendIcon = trend?.direction === "up" ? TrendingUp : TrendingDown;

  return (
    <Card className={cn("relative overflow-hidden group hover:shadow-card transition-all duration-200", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div className={cn("p-2 rounded-lg", colorClasses[color])}>
          <Icon className="w-4 h-4" />
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-2">
          {loading ? (
            <div className="h-8 bg-muted animate-pulse rounded" />
          ) : (
            <div className="text-2xl font-bold text-foreground animate-number-roll">
              {typeof value === "number" ? value.toLocaleString() : value}
            </div>
          )}
          
          <div className="flex items-center gap-2 text-xs">
            {trend && (
              <div className={cn("flex items-center gap-1", trendColor)}>
                <TrendIcon className="w-3 h-3" />
                <span className="font-medium">
                  {trend.value > 0 ? "+" : ""}{trend.value}%
                </span>
              </div>
            )}
            {subtitle && (
              <span className="text-muted-foreground">
                {trend ? trend.label || "from last period" : subtitle}
              </span>
            )}
          </div>
        </div>
        
        {/* Hover glow effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
      </CardContent>
    </Card>
  );
}

interface MetricRowProps {
  label: string;
  value: string | number;
  change?: number;
  className?: string;
}

export function MetricRow({ label, value, change, className }: MetricRowProps) {
  return (
    <div className={cn("flex items-center justify-between py-2", className)}>
      <span className="text-sm text-muted-foreground">{label}</span>
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium">
          {typeof value === "number" ? value.toLocaleString() : value}
        </span>
        {change !== undefined && (
          <span className={cn(
            "text-xs px-1.5 py-0.5 rounded",
            change >= 0 ? "text-success bg-success/10" : "text-destructive bg-destructive/10"
          )}>
            {change > 0 ? "+" : ""}{change}%
          </span>
        )}
      </div>
    </div>
  );
}