import { BookOpen, BrainCircuit, Target, TrendingUp } from "lucide-react";
import StatCard from "./StatCard.jsx";
import { ROUTES } from "../../lib/routes.js";

export default function DashboardStats({ data, isLoading }) {
  return (
    <section aria-label="Learning statistics" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      <StatCard
        icon={BookOpen}
        label="Learning Spaces"
        value={isLoading ? "" : data?.learningSpaces?.total ?? 0}
        to={ROUTES.learningSpaces}
        tone="brand"
        isLoading={isLoading}
      />
      <StatCard
        icon={BrainCircuit}
        label="Total Quizzes"
        value={isLoading ? "" : data?.quizStats?.totalQuizzes ?? 0}
        to={ROUTES.quizHistory}
        tone="brand"
        isLoading={isLoading}
      />
      <StatCard
        icon={Target}
        label="Average Score"
        value={isLoading ? "" : data?.quizStats?.averageScore ?? 0}
        suffix="%"
        to={ROUTES.quizHistory}
        tone="focus"
        isLoading={isLoading}
      />
      <StatCard
        icon={TrendingUp}
        label="Progress"
        value={isLoading ? "" : data?.learningProgress?.overallPercentage ?? 0}
        suffix="%"
        to={ROUTES.analytics}
        tone="focus"
        isLoading={isLoading}
      />
    </section>
  );
}
