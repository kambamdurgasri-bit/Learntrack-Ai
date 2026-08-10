import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "../../store/useAuthStore.js";
import { ROUTES } from "../../lib/routes.js";

// Gate for any route that requires an authenticated user. Module 2 is
// mounted behind this exactly the way every other authenticated module
// (Learning Management, Quiz, Analytics, Profile) should be.
export default function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuthStore();

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-surface-bg">
        <div
          className="h-8 w-8 animate-spin rounded-full border-2 border-brand-600 border-t-transparent"
          role="status"
          aria-label="Checking your session"
        />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.login} replace />;
  }

  return <Outlet />;
}
