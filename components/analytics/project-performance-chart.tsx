"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useEffect, useState } from "react";
import { GetManyProjectsAction } from "@/action/getPorject.action";
import { toast } from "sonner";
import { TaskStatus } from "@/lib/generated/prisma/enums";

interface ProjectPerformanceData {
  id: string;
  name: string;
  progress: number;
  totalTasks: number;
  completedTasks: number;
}

export default function ProjectPerformanceChart() {
  const [loading, setLoading] = useState(true);
  const [projectPerformanceChart, setProjePerformanceChart] = useState<
    ProjectPerformanceData[]
  >([]);

  useEffect(() => {
    async function getProjectPerformance() {
      setLoading(true);
      try {
        const { error, result } = await GetManyProjectsAction();
        if (error) {
          toast.error(error);
          return;
        }
        if (!result) {
          toast.error("No data found");
          return;
        }
        const data = result.map((item) => {
          const totalTasks = item.tasks.length;

          const completedTasks = item.tasks.filter(
            (task) => task.status === TaskStatus.DONE,
          ).length;

          const progress =
            totalTasks === 0
              ? 0
              : Math.round((completedTasks / totalTasks) * 100);

          return {
            id: item.id,
            name: item.name,
            progress,
            totalTasks,
            completedTasks,
          };
        });

        setProjePerformanceChart(data);
      } finally {
        setLoading(false);
      }
    }
    getProjectPerformance();
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Project performance</CardTitle>
        <CardDescription>
          Task completion progress across projects.
        </CardDescription>
      </CardHeader>

      <CardContent>
        {loading ? (
          <Skeleton className="h-[350px] w-full rounded-lg" />
        ) : projectPerformanceChart.length === 0 ? (
          <div className="flex h-[350px] items-center justify-center rounded-lg border border-dashed border-border bg-muted/20">
            <p className="text-sm text-muted-foreground">
              No project data available.
            </p>
          </div>
        ) : (
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={projectPerformanceChart}
                layout="vertical"
                margin={{
                  top: 10,
                  right: 16,
                  left: 8,
                  bottom: 10,
                }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  horizontal={false}
                  stroke="var(--border)"
                />

                <XAxis
                  type="number"
                  domain={[0, 100]}
                  tickFormatter={(value) => `${value}%`}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                />

                <YAxis
                  type="category"
                  dataKey="name"
                  width={120}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                />

                <Tooltip
                  cursor={{ fill: "var(--muted)", opacity: 0.5 }}
                  contentStyle={{
                    backgroundColor: "var(--popover)",
                    borderColor: "var(--border)",
                    borderRadius: "0.5rem",
                    fontSize: "0.75rem",
                    color: "var(--popover-foreground)",
                  }}
                  formatter={(value) => [`${value}%`, "Progress"]}
                />

                <Bar
                  dataKey="progress"
                  fill="var(--primary)"
                  radius={[0, 6, 6, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
