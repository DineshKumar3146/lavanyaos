import { cn } from "@/lib/utils";
import { TrendingDown, TrendingUp } from "lucide-react";

interface KPICardProps {
  label: string;
  value: string;
  trend?: number; // positive = up, negative = down
  trendLabel?: string;
  icon: React.ReactNode;
  iconBg?: string;
  className?: string;
}

export function KPICard({
  label,
  value,
  trend,
  trendLabel,
  icon,
  iconBg,
  className,
}: KPICardProps) {
  const isPositive = trend !== undefined && trend >= 0;

  return (
    <div
      className={cn(
        "bg-card rounded-xl p-5 border border-border shadow-subtle hover:shadow-elevated transition-smooth flex flex-col gap-4",
        className,
      )}
    >
      <div className="flex items-start justify-between">
        <div
          className={cn(
            "w-11 h-11 rounded-lg flex items-center justify-center",
            iconBg ?? "bg-primary/10",
          )}
        >
          {icon}
        </div>
        {trend !== undefined && (
          <div
            className={cn(
              "flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full",
              isPositive
                ? "bg-emerald-50 text-emerald-600"
                : "bg-red-50 text-red-600",
            )}
          >
            {isPositive ? (
              <TrendingUp className="w-3 h-3" />
            ) : (
              <TrendingDown className="w-3 h-3" />
            )}
            {isPositive ? "+" : ""}
            {trend}%
          </div>
        )}
      </div>

      <div>
        <p className="kpi-value">{value}</p>
        <p className="kpi-label mt-1">{label}</p>
        {trendLabel && (
          <p className="text-xs text-muted-foreground mt-1">{trendLabel}</p>
        )}
      </div>
    </div>
  );
}
