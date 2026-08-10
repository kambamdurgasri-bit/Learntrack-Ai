import { useNavigate } from "react-router-dom";
import { GraduationCap } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore.js";
import { ROUTES } from "../lib/routes.js";

// Placeholder for Module 1. Only exists so the auth redirect flow has
// somewhere real to land; the actual login form, validation, and JWT
// handling belong to Module 1's implementation.
export default function LoginPage() {
  const { login, isLoading } = useAuthStore();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    await login();
    navigate(ROUTES.dashboard);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-bg px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-2xl border border-ink-400/10 bg-surface-card p-8 shadow-card"
      >
        <div className="mb-6 flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">
            <GraduationCap size={18} />
          </div>
          <span className="font-display text-lg font-semibold">LearnTrack AI</span>
        </div>
        <h1 className="text-lg font-semibold">Sign in</h1>
        <p className="mt-1 text-sm text-ink-600">
          Module 1 placeholder — press continue to preview the Dashboard.
        </p>
        <button
          type="submit"
          disabled={isLoading}
          className="mt-6 w-full rounded-xl bg-brand-600 py-2.5 text-sm font-medium text-white transition hover:bg-brand-700 disabled:opacity-60"
        >
          {isLoading ? "Signing in…" : "Continue to Dashboard"}
        </button>
      </form>
    </div>
  );
}
