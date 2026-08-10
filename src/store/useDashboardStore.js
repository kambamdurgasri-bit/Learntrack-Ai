import { create } from "zustand";
import { getDashboardData } from "../services/dashboardService.js";

// Owns Module 2's async data state. Kept separate from useAuthStore and
// any future Module 3/4/5 stores so a dashboard-data failure can never
// affect authentication state or other modules.
export const useDashboardStore = create((set, get) => ({
  data: null,
  status: "idle", // idle | loading | success | error
  error: null,

  fetchDashboard: async () => {
    if (get().status === "loading") return;
    set({ status: "loading", error: null });
    try {
      const data = await getDashboardData();
      set({ data, status: "success" });
    } catch (err) {
      set({
        status: "error",
        error: err?.message || "Something went wrong while loading your dashboard.",
      });
    }
  },
}));
