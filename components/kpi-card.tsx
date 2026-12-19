import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon, TrendingDown, TrendingUp } from "lucide-react";

interface KpiCardProps {
  title: string;
  value: number | string;
  icon: LucideIcon;
  change?: number;
  description?: string;
}

export default function KpiCard({
  title,
  value,
  icon: Icon,
  change,
  description,
}: KpiCardProps) {
  const isPositive = change === undefined ? true : change >= 0;

  return (
    <Card>
      <CardContent className="flex items-start justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-muted-foreground">{title}</p>

          <p className="text-2xl font-semibold tracking-tight tabular-nums">
            {value}
          </p>

          {(change !== undefined || description) && (
            <div className="flex items-center gap-1.5 text-xs">
              {change !== undefined && (
                <span
                  className={
                    isPositive
                      ? "inline-flex items-center gap-1 font-medium text-emerald-600 dark:text-emerald-400"
                      : "inline-flex items-center gap-1 font-medium text-destructive"
                  }
                >
                  {isPositive ? (
                    <TrendingUp className="size-3.5" />
                  ) : (
                    <TrendingDown className="size-3.5" />
                  )}
                  {Math.abs(change)}%
                </span>
              )}

              {description && (
                <span className="text-muted-foreground">{description}</span>
              )}
            </div>
          )}
        </div>

        <div className="flex size-10 items-center justify-center rounded-lg border border-border bg-muted/40 text-muted-foreground">
          <Icon className="size-5" />
        </div>
      </CardContent>
    </Card>
  );
}
