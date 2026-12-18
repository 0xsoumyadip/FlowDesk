"use client";

import { FetchTasksAction } from "@/action/fetchTasks.action";
import { useEffect, useState } from "react";
import type { Task} from "@/lib/generated/prisma/client"
import { toast } from "sonner";

export function useTasks () {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(false);

    async function getTasks () {
        setLoading(true);

        const response = await FetchTasksAction();

        if(response.error){
            toast.error(response.error);
        }

        setTasks(response.result ?? []);
        setLoading(false);
    }

    useEffect(() => {
        void getTasks();
    }, []);

    return {
        tasks,
        loading,
        refetch: getTasks
    }
}