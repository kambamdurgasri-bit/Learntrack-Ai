// ============================================================
// ISOLATED MOCK DATA LAYER
// ============================================================
// This is the ONLY place mock values live for Module 2. Every field here
// mirrors the fields promised in Module_Integration_Contracts.md so that
// swapping this file for real API responses (once Modules 3/4/5/6 expose
// endpoints) requires no changes to components, the store, or the service
// layer's return shape.

export const mockDashboardResponse = {
  // From Module 3 — Learning Management
  learningSpaces: {
    total: 4,
    items: [
      { id: "ls_1", subject: "Machine Learning", progress: 68 },
      { id: "ls_2", subject: "DBMS", progress: 42 },
      { id: "ls_3", subject: "Operating Systems", progress: 81 },
      { id: "ls_4", subject: "Python", progress: 55 },
    ],
  },
  todaySchedule: [
    {
      id: "sch_1",
      subject: "Machine Learning",
      topic: "Gradient Descent",
      startTime: "09:00",
      endTime: "10:00",
      status: "completed", // completed | current | upcoming
    },
    {
      id: "sch_2",
      subject: "DBMS",
      topic: "Normalization",
      startTime: "10:30",
      endTime: "11:30",
      status: "current",
    },
    {
      id: "sch_3",
      subject: "Operating Systems",
      topic: "Deadlocks",
      startTime: "17:00",
      endTime: "18:00",
      status: "upcoming",
    },
  ],
  learningProgress: {
    overallPercentage: 64,
  },

  // From Module 4 — Quiz & Assessment
  quizStats: {
    totalQuizzes: 27,
    averageScore: 78,
  },
  recentQuizResults: [
    {
      id: "qz_1",
      subject: "Machine Learning",
      topic: "Neural Networks",
      score: 8,
      totalMarks: 10,
      accuracy: 80,
      attemptDate: "2026-08-07",
      timeTakenMinutes: 12,
    },
    {
      id: "qz_2",
      subject: "DBMS",
      topic: "Normalization",
      score: 9,
      totalMarks: 10,
      accuracy: 90,
      attemptDate: "2026-08-06",
      timeTakenMinutes: 9,
    },
    {
      id: "qz_3",
      subject: "Python",
      topic: "Decorators",
      score: 6,
      totalMarks: 10,
      accuracy: 60,
      attemptDate: "2026-08-04",
      timeTakenMinutes: 15,
    },
  ],

  // From Module 5 — Analytics & AI
  performanceSummary: {
    trend: "up", // up | down | flat
    weeklyScores: [
      { label: "Mon", score: 62 },
      { label: "Tue", score: 70 },
      { label: "Wed", score: 65 },
      { label: "Thu", score: 74 },
      { label: "Fri", score: 78 },
      { label: "Sat", score: 81 },
      { label: "Sun", score: 78 },
    ],
  },
  recommendationPreview: {
    weakTopic: "DBMS · Normalization",
    suggestion:
      "Your accuracy on Normalization questions dropped this week — a short review could help before your next quiz.",
    recommendedAction: "Review Normalization",
  },

  // From Module 6 — Profile
  profileSummary: {
    displayName: "Aditi Sharma",
    avatarUrl: null,
  },
};

// Simulated network latency so loading states are visible in the demo.
export function fetchMockDashboardData() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockDashboardResponse), 600);
  });
}
