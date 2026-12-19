"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import { Search, UserRound, Check } from "lucide-react";
import { toast } from "sonner";
import { GetOneProjectAction } from "@/action/getPorject.action";
import type { Project } from "@/lib/generated/prisma/client";
import SearchUserAction from "@/action/searchUser.action";
import { APIError } from "better-auth";
import CreateTaskAction from "@/action/createTask.action";
import {
  TASK_PRIORITIES,
  TASK_STATUSES,
  type TaskPriority,
  type TaskStatus,
} from "@/lib/constants/task";
import { useRouter } from "next/navigation";

interface TaskAssignee {
  id: string;
  name: string;
  email: string;
  image: string | null;
  employeeId: string | null;
}

export default function CreateTaskForm() {
  const [status, setStatus] = useState<TaskStatus>("PLANNING");
  const [priority, setPriority] = useState<TaskPriority>("MEDIUM");
  const [projectName, setProjectName] = useState("");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedUser, setSelectedUser] = useState<TaskAssignee | null>(null);
  const [employeeId, setEmployeeId] = useState("");
  const [projectId, setProjectId] = useState("");
  const [userId, setUserId] = useState("");
  const [dueDate, setDueDate] = useState<Date | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleGetProject() {
    if (!projectName.trim()) {
      toast.error("Enter a project name.");
      return;
    }

    setLoading(true);
    try {
      const { error, result } = await GetOneProjectAction(projectName);

      if (error) {
        toast.error(error);
        return;
      }

      if (!result) {
        toast.error("No project found with this name.");
        setProjectId("");
        setSelectedProject(null);
        return;
      }

      setSelectedProject(result);
    } finally {
      setLoading(false);
    }
  }

  async function handleGetUser() {
    if (!employeeId) {
      toast.error("Enter an employee ID.");
      return;
    }

    setLoading(true);
    try {
      const { error, result } = await SearchUserAction(employeeId);

      if (error) {
        toast.error(error);
        return;
      }
      if (!result) {
        toast.error("No user found with this employee ID.");
        setUserId("");
        setSelectedUser(null);
        return;
      }

      setSelectedUser(result);
    } finally {
      setLoading(false);
    }
  }

  async function handleClick(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    try {
      const data = {
        projectId,
        assigneeId: userId || null,
        dueDate,
        title,
        description,
        status,
        priority,
      };

      const { error } = await CreateTaskAction(data);

      if (error) {
        toast.error(error);
      } else {
        toast.success("Task created successfully.");
        router.push("/admin/tasks");
      }
    } catch (err) {
      if (err instanceof APIError) {
        toast.error(err.message);
      }
      toast.error("Failed to create new task.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="mx-auto w-full max-w-4xl">
      <CardContent>
        <form onSubmit={handleClick} className="space-y-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="project-search">Project</Label>

              <div className="flex gap-2">
                <Input
                  id="project-search"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder="Search project..."
                />

                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={handleGetProject}
                  disabled={loading}
                  aria-label="Search project"
                >
                  <Search className="size-4" />
                </Button>
              </div>

              {selectedProject && (
                <div className="flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/30 p-2.5">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="size-1.5 shrink-0 rounded-full bg-primary" />
                    <p className="truncate text-sm font-medium">
                      {selectedProject.name}
                    </p>
                  </div>

                  <Button
                    type="button"
                    size="xs"
                    variant="outline"
                    disabled={loading}
                    onClick={() => {
                      setSelectedProject(null);
                      setProjectId(selectedProject.id);
                      setProjectName(selectedProject.name);
                      toast.success("Project selected.");
                    }}
                  >
                    <Check className="size-3" />
                    Select
                  </Button>
                </div>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="assignee-search">Assigned to</Label>

              <div className="flex gap-2">
                <Input
                  id="assignee-search"
                  value={employeeId}
                  onChange={(e) => setEmployeeId(e.target.value)}
                  placeholder="Employee ID..."
                />

                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={handleGetUser}
                  disabled={loading}
                  aria-label="Search user"
                >
                  <Search className="size-4" />
                </Button>
              </div>

              {selectedUser && (
                <div className="flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/30 p-2.5">
                  <div className="flex min-w-0 items-center gap-2">
                    <UserRound className="size-3.5 shrink-0 text-muted-foreground" />
                    <p className="truncate text-sm font-medium">
                      {selectedUser.name}
                    </p>
                  </div>

                  <Button
                    type="button"
                    size="xs"
                    variant="outline"
                    onClick={() => {
                      setSelectedUser(null);
                      setUserId(selectedUser.id);
                      setEmployeeId(selectedUser.employeeId ?? "");
                      toast.success("User selected.");
                    }}
                  >
                    <Check className="size-3" />
                    Select
                  </Button>
                </div>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="due-date">Due date</Label>
              <Input
                id="due-date"
                value={dueDate ? dueDate.toISOString().split("T")[0] : ""}
                onChange={(e) =>
                  setDueDate(e.target.value ? new Date(e.target.value) : null)
                }
                type="date"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="task-title">Title</Label>
              <Input
                id="task-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter task title..."
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="task-description">Description</Label>
            <Textarea
              id="task-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add context, acceptance criteria, or notes..."
              rows={4}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Status</Label>

              <Select
                value={status}
                onValueChange={(value) => setStatus(value as TaskStatus)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>

                <SelectContent>
                  {TASK_STATUSES.map((status) => (
                    <SelectItem key={status} value={status}>
                      {status.replaceAll("_", " ")}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label>Priority</Label>

              <Select
                value={priority}
                onValueChange={(value) => setPriority(value as TaskPriority)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>

                <SelectContent>
                  {TASK_PRIORITIES.map((priority) => (
                    <SelectItem key={priority} value={priority}>
                      {priority}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex flex-col-reverse gap-2 border-t border-border pt-5 sm:flex-row sm:justify-end">
            <Button
              type="button"
              disabled={loading}
              variant="outline"
              onClick={() => router.back()}
            >
              Cancel
            </Button>

            <Button type="submit" disabled={loading}>
              {loading ? "Saving..." : "Create task"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
