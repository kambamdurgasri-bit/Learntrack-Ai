import { fetchMockDashboardData } from "../mocks/dashboardMock.js";

// ============================================================
// DASHBOARD DATA SERVICE
// ============================================================
// Single seam between the Dashboard UI and its data source. Right now it
// resolves from the isolated mock layer (see src/mocks/dashboardMock.js).
//
// TO CONNECT REAL BACKENDS LATER:
// Replace the body of `getDashboardData` with real calls to each module's
// API (e.g. GET /api/learning-spaces/summary, GET /api/quizzes/summary,
// GET /api/analytics/summary, GET /api/profile/summary) and compose them
// into the same shape returned below. No component or store code needs to
// change — they only depend on this function's return shape.
//
// Expected shape (matches Module_Integration_Contracts.md):
// {
//   learningSpaces: { total, items },
//   todaySchedule: [...],
//   learningProgress: { overallPercentage },
//   quizStats: { totalQuizzes, averageScore },
//   recentQuizResults: [...],
//   performanceSummary: { trend, weeklyScores },
//   recommendationPreview: { weakTopic, suggestion, recommendedAction } | null,
//   profileSummary: { displayName, avatarUrl },
// }
export async function getDashboardData() {
  // Swap this line for a real fetch("/api/dashboard/summary") once the
  // backend exists — everything downstream is already shaped for it.
  const data = await fetchMockDashboardData();
  return data;
}
