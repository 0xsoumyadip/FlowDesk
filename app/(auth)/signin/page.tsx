import SignInOAuth from "@/components/signin-o-auth";
import SignInForm from "@/components/signInForm";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{
    error?: string;
    error_description?: string;
  }>;
}) {
  const { error, error_description } = await searchParams;
  const oauthError = error
    ? (error_description ??
      "Google or GitHub sign-in was cancelled or failed. Please try again.")
    : null;

  return (
    <main className="relative flex flex-1 items-start justify-center px-4 py-10 sm:items-center sm:py-16">
      <div className="app-grid-bg pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]" />

      <div className="relative w-full max-w-[420px]">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_16px_40px_-24px_rgba(16,24,40,0.16)] sm:p-8">
          {oauthError && (
            <p
              role="alert"
              className="mb-5 rounded-lg border border-destructive/20 bg-destructive/5 px-3.5 py-2.5 text-sm text-destructive"
            >
              {oauthError}
            </p>
          )}

          <SignInForm />

          <div className="mt-6 border-t border-border pt-6">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px flex-1 bg-border" />
              <span className="text-xs font-medium text-muted-foreground">
                Or continue with
              </span>
              <span className="h-px flex-1 bg-border" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <SignInOAuth provider="google" />
              <SignInOAuth provider="github" />
            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Secure access for your FlowDesk workspace.
        </p>
      </div>
    </main>
  );
}
