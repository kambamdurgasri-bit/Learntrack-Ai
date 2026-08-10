import { useEffect } from "react";
import AppLayout from "../components/layout/AppLayout.jsx";
import DashboardTabs from "../components/dashboard/DashboardTabs.jsx";
import AttendanceOverviewChart from "../components/dashboard/AttendanceOverviewChart.jsx";
import AttendanceByClassChart from "../components/dashboard/AttendanceByClassChart.jsx";
import RecommendationPreview from "../components/dashboard/RecommendationPreview.jsx";
import QuickNavigation from "../components/dashboard/QuickNavigation.jsx";
import RightPanel from "../components/dashboard/RightPanel.jsx";
import { useDashboardStore } from "../store/useDashboardStore.js";

export default function Dashboard() {
  const { data, status, error, fetchDashboard } = useDashboardStore();

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  const isLoading = status === "idle" || status === "loading";

  return (
    <AppLayout>
      <div className="flex gap-0 xl:gap-6 min-h-full">
        {/* ── Main content ── */}
        <div className="flex-1 min-w-0 flex flex-col gap-0 pb-8">
          {/* Stats widget */}
          <DashboardTabs data={data} isLoading={isLoading} />

          {/* Charts: stack on mobile, 2-col on lg */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mt-4 sm:mt-6">
            <AttendanceOverviewChart data={data} isLoading={isLoading} />
            <AttendanceByClassChart data={data} isLoading={isLoading} />
          </div>

          {/* AI Recommendation */}
          <RecommendationPreview
            recommendation={data?.recommendationPreview}
            status={status}
            error={error}
            onRetry={fetchDashboard}
          />

          {/* Quick Navigation */}
          <QuickNavigation />

          {/* Right panel content on small screens (below xl) */}
          <div className="xl:hidden mt-6">
            <RightPanel data={data} isLoading={isLoading} inline />
          </div>
        </div>

        {/* ── Right sidebar — only on xl+ ── */}
        <RightPanel data={data} isLoading={isLoading} />
      </div>
    </AppLayout>
  );
}
