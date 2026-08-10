import AppLayout from "../components/layout/AppLayout.jsx";

// Stand-in for pages owned by other modules (Learning Spaces, Timetable,
// Quiz, Analytics, Recommendations, Profile) that haven't been built yet.
// Keeps Module 2's navigation links pointing at real, working routes
// instead of dead links, without faking those modules' functionality.
export default function ComingSoonPage({ title }) {
  return (
    <AppLayout>
      <div className="flex h-[60vh] flex-col items-center justify-center rounded-2xl border border-dashed border-ink-400/30 bg-surface-card text-center">
        <h1 className="text-xl font-semibold">{title}</h1>
        <p className="mt-2 max-w-sm text-sm text-ink-600">
          This module is being built separately. Once it ships, the
          Dashboard will connect to it automatically — no changes needed
          here.
        </p>
      </div>
    </AppLayout>
  );
}
