// Central route registry for LearnTrack AI.
//
// Every module should import paths from here rather than hardcoding route
// strings. Module 2 (Dashboard) only *consumes* these paths for navigation —
// the actual pages behind Modules 1, 3, 4, 5, 6 are owned by their teams and
// are represented here with lightweight placeholders until those modules
// land.
export const ROUTES = {
  login: "/login",
  register: "/register",
  dashboard: "/dashboard",
  learningSpaces: "/learning-spaces",
  timetable: "/timetable",
  quizHome: "/quiz",
  quizHistory: "/quiz/history",
  analytics: "/analytics",
  recommendations: "/recommendations",
  profile: "/profile",
};
