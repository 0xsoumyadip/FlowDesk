"use client";

import { FetchTasksAction } from "@/action/fetchTasks.action";
import { useCallback, useEffect, useState } from "react";
import type { Task } from "@/lib/generated/prisma/client";
import { toast } from "sonner";

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  const getTasks = useCallback(async () => {
    setLoading(true);
    const response = await FetchTasksAction();

    if (response.error) {
      toast.error(response.error);
    }

    setTasks(response.result ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    let cancelled = false;

    FetchTasksAction()
      .then((response) => {
        if (cancelled) return;
        if (response.error) {
          toast.error(response.error);
        }
        setTasks(response.result ?? []);
        setLoading(false);
      })
      .catch(() => {
        if (cancelled) return;
        toast.error("Failed to load tasks.");
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return {
    tasks,
    loading,
    refetch: getTasks,
  };
}
