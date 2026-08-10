import { create } from "zustand";

// ============================================================
// MODULE 1 PLACEHOLDER — AUTHENTICATION
// ============================================================
// This store stands in for Module 1's real authentication state until that
// module is implemented. Module 2 (Dashboard) and any other module should
// depend ONLY on this shape:
//
//   { user, isAuthenticated, isLoading, login(), logout() }
//
// When Module 1 lands, replace the internals of this file (swap the mock
// login for a real JWT-backed API call) WITHOUT changing this shape, and
// every consumer keeps working unmodified.

const MOCK_USER = {
  id: "usr_demo_001",
  name: "Aditi Sharma",
  email: "aditi.sharma@example.com",
  avatarUrl: null, // falls back to initials avatar
};

export const useAuthStore = create((set) => ({
  user: MOCK_USER,
  isAuthenticated: true, // flip to false to see the redirect-to-login flow
  isLoading: false,

  login: async (_email, _password) => {
    set({ isLoading: true });
    await new Promise((r) => setTimeout(r, 400));
    set({ user: MOCK_USER, isAuthenticated: true, isLoading: false });
  },

  logout: () => set({ isAuthenticated: false }),
}));
