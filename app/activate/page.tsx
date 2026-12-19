import UserActivationForm from "@/components/user-activation-form";

export default function ActivatePage() {
  return (
    <main className="relative flex flex-1 items-start justify-center px-4 py-10 sm:items-center sm:py-16">
      <div className="app-grid-bg pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]" />

      <div className="relative w-full max-w-md">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_16px_40px_-24px_rgba(16,24,40,0.16)] sm:p-8">
          <UserActivationForm />
        </div>
      </div>
    </main>
  );
}
