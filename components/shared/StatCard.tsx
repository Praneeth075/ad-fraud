import * as React from "react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { TrendingDown, TrendingUp } from "lucide-react";

type StatCardProps = {
  title: string;
  value: string | number;
  subtitle?: string;
  delta?: number;
  deltaLabel?: string;
  className?: string;
  valueClassName?: string;
};

export function StatCard({
  title,
  value,
  subtitle,
  delta,
  deltaLabel,
  className,
  valueClassName,
}: StatCardProps) {
  const isPositiveDelta = delta !== undefined && delta > 0;
  const isNegativeDelta = delta !== undefined && delta < 0;

  return (
    <Card className={cn("min-w-0", className)}>
      <CardContent className="p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {title}
        </p>
        <div className="mt-1 flex items-end gap-2">
          <span
            className={cn(
              "font-heading text-2xl font-bold leading-none",
              valueClassName
            )}
          >
            {value}
          </span>
          {delta !== undefined && (
            <span
              className={cn(
                "mb-0.5 flex items-center gap-0.5 text-xs font-medium",
                isNegativeDelta && "text-green-500",
                isPositiveDelta && "text-red-500"
              )}
            >
              {isNegativeDelta ? (
                <TrendingDown className="size-3" />
              ) : (
                <TrendingUp className="size-3" />
              )}
              {delta > 0 ? "+" : ""}
              {delta}%
            </span>
          )}
        </div>
        {subtitle && (
          <p className="mt-0.5 text-xs text-muted-foreground">{subtitle}</p>
        )}
        {deltaLabel && (
          <p className="mt-0.5 text-xs text-muted-foreground">{deltaLabel}</p>
        )}
      </CardContent>
    </Card>
  );
}
