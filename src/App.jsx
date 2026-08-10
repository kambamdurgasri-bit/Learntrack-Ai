import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/common/ProtectedRoute.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import ComingSoonPage from "./pages/ComingSoonPage.jsx";
import { ROUTES } from "./lib/routes.js";

export default function App() {
  return (
    <Routes>
      <Route path={ROUTES.login} element={<LoginPage />} />

      <Route element={<ProtectedRoute />}>
        <Route path={ROUTES.dashboard} element={<Dashboard />} />

        {/* Placeholders — real pages belong to Modules 3, 4, 5, 6 */}
        <Route path={ROUTES.learningSpaces} element={<ComingSoonPage title="Learning Spaces" />} />
        <Route path={ROUTES.timetable} element={<ComingSoonPage title="Timetable" />} />
        <Route path={ROUTES.quizHome} element={<ComingSoonPage title="Topic Quiz" />} />
        <Route path={ROUTES.quizHistory} element={<ComingSoonPage title="Quiz History" />} />
        <Route path={ROUTES.analytics} element={<ComingSoonPage title="Analytics" />} />
        <Route path={ROUTES.recommendations} element={<ComingSoonPage title="Recommendations" />} />
        <Route path={ROUTES.profile} element={<ComingSoonPage title="Profile" />} />
      </Route>

      <Route path="/" element={<Navigate to={ROUTES.dashboard} replace />} />
      <Route path="*" element={<ComingSoonPage title="Page not found" />} />
    </Routes>
  );
}
