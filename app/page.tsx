import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  FolderKanban,
  ListChecks,
  MessagesSquare,
} from "lucide-react";

import GetStartedButton from "@/components/get-started-button";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const features = [
  {
    title: "Projects in one place",
    description:
      "Keep scope, owners, timelines, and team members organized in a single shared view.",
    icon: FolderKanban,
  },
  {
    title: "Tasks that stay visible",
    description:
      "Track priorities, due dates, and progress so the next step is always clear.",
    icon: ListChecks,
  },
  {
    title: "Context in the conversation",
    description:
      "Discuss work directly on tasks and keep decisions attached to the work they affect.",
    icon: MessagesSquare,
  },
];

const previewTasks = [
  {
    title: "Finalize onboarding flow",
    project: "Website refresh",
    status: "In progress",
    statusClass: "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300",
    priority: "High",
  },
  {
    title: "Review Q3 campaign brief",
    project: "Growth launch",
    status: "Planning",
    statusClass: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
    priority: "Medium",
  },
  {
    title: "Ship billing page updates",
    project: "Core product",
    status: "Done",
    statusClass:
      "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300",
    priority: "Low",
  },
];

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="app-grid-bg pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_72%)]" />
        <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />

        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-4 pt-16 pb-20 sm:px-6 sm:pt-24 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pt-28 lg:pb-28">
          <div className="max-w-xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
              <span className="size-1.5 rounded-full bg-primary" />
              Project &amp; task workspace
            </div>

            <h1 className="text-[2.5rem] leading-[1.06] font-semibold tracking-[-0.04em] text-foreground sm:text-5xl lg:text-[3.5rem]">
              Plan projects.
              <br />
              Move work forward.
            </h1>

            <p className="mt-6 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg">
              FlowDesk brings projects, tasks, and team conversations into one
              calm workspace — so everyone knows what to do next.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <GetStartedButton size="lg" className="h-11 px-5" />

              <Link
                href="/signin"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-11 px-5",
                )}
              >
                Sign in
                <ArrowRight className="size-4" />
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-primary" />
                Simple setup
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-primary" />
                Focused by default
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-primary" />
                Built for teams
              </span>
            </div>
          </div>

          {/* Product preview */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-primary/5 blur-2xl" />

            <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-[0_24px_60px_-24px_rgba(16,24,40,0.18)]">
              <div className="flex items-center justify-between border-b border-border px-5 py-4">
                <div>
                  <p className="text-sm font-semibold tracking-tight text-foreground">
                    Workspace overview
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Active projects and tasks
                  </p>
                </div>
                <span className="rounded-md bg-emerald-50 px-2 py-1 text-[11px] font-medium text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                  On track
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 border-b border-border bg-muted/25 px-5 py-4">
                <div className="rounded-lg border border-border bg-card p-3">
                  <p className="text-xs text-muted-foreground">
                    Active projects
                  </p>
                  <p className="mt-1 text-xl font-semibold tracking-tight text-foreground">
                    04
                  </p>
                </div>
                <div className="rounded-lg border border-border bg-card p-3">
                  <p className="text-xs text-muted-foreground">
                    Completed this week
                  </p>
                  <p className="mt-1 text-xl font-semibold tracking-tight text-foreground">
                    12
                  </p>
                </div>
              </div>

              <div className="space-y-1 p-3">
                {previewTasks.map((task) => (
                  <div
                    key={task.title}
                    className="flex items-center justify-between gap-3 rounded-lg px-2.5 py-3 transition-colors hover:bg-muted/40"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-foreground">
                        {task.title}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-muted-foreground">
                        {task.project}
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <span
                        className={cn(
                          "rounded-md px-2 py-0.5 text-[11px] font-medium",
                          task.statusClass,
                        )}
                      >
                        {task.status}
                      </span>
                      <span className="text-[11px] text-muted-foreground">
                        {task.priority} priority
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-border px-5 py-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">
                    Weekly progress
                  </span>
                  <span className="font-medium text-foreground">72%</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                  <div className="h-full w-[72%] rounded-full bg-primary" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.14em] text-primary uppercase">
            Everything you need
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Less clutter. More clarity.
          </h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">
            A focused set of tools that help your team plan clearly, work
            visibly, and stay aligned without the noise.
          </p>
        </div>

        <div className="mt-10 grid divide-y divide-border border-y border-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="px-0 py-7 sm:px-6 sm:py-8 sm:first:pl-0 sm:last:pr-0"
              >
                <div className="mb-4 flex size-9 items-center justify-center rounded-lg border border-border bg-card text-primary shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
                  <Icon className="size-[18px]" />
                </div>
                <h3 className="text-[15px] font-semibold tracking-tight text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto w-full max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 rounded-2xl border border-border bg-card px-6 py-8 shadow-[0_1px_2px_rgba(16,24,40,0.04)] sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:py-10">
          <div className="max-w-xl">
            <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              Bring your team&apos;s work into focus.
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Start with a clean workspace and build momentum from day one.
            </p>
          </div>

          <GetStartedButton size="lg" className="h-11 shrink-0 px-5" />
        </div>
      </section>

      <footer className="mt-auto border-t border-border">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <p>© 2026 FlowDesk. All rights reserved.</p>
          <p>Clear projects. Calm teams.</p>
        </div>
      </footer>
    </main>
  );
}
