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
    <Card className="rounded-2xl border-0 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <CardContent className="flex items-center justify-between p-6">
        <div className="space-y-3">
          <p className="text-sm font-medium text-muted-foreground">
            {title}
          </p>

          <h2 className="text-4xl font-bold tracking-tight">
            {value}
          </h2>

          {(change !== undefined || description) && (
            <div className="flex items-center gap-2 text-sm">
              {change !== undefined && (
                <>
                  {isPositive ? (
                    <TrendingUp className="h-4 w-4 text-green-600" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-600" />
                  )}

                  <span
                    className={
                      isPositive
                        ? "font-medium text-green-600"
                        : "font-medium text-red-600"
                    }
                  >
                    {Math.abs(change)}%
                  </span>
                </>
              )}

              {description && (
                <span className="text-muted-foreground">
                  {description}
                </span>
              )}
            </div>
          )}
        </div>

        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50">
          <Icon className="h-8 w-8 text-[#036EFF]" />
        </div>
      </CardContent>
    </Card>
  );
}