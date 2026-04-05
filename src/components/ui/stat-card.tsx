import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description?: string;
  trend?: { value: number; positive: boolean };
  className?: string;
}

export function StatCard({ title, value, icon: Icon, description, trend, className }: StatCardProps) {
  return (
    <div className={cn("rounded-xl border border-gray-200 bg-white p-6 shadow-sm", className)}>
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <div className="rounded-lg bg-amber-50 p-2">
          <Icon className="h-5 w-5 text-amber-600" />
        </div>
      </div>
      <div className="mt-3">
        <p className="text-3xl font-bold text-gray-900">{value}</p>
        {description && <p className="text-sm text-gray-500 mt-1">{description}</p>}
        {trend && (
          <p className={cn("text-sm mt-1 font-medium", trend.positive ? "text-green-600" : "text-red-600")}>
            {trend.positive ? "+" : ""}{trend.value}% from last period
          </p>
        )}
      </div>
    </div>
  );
}
