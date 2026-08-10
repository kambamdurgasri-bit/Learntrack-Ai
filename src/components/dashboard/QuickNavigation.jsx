import { Link } from "react-router-dom";
import { BookOpen, CalendarDays, BrainCircuit, History, LineChart, Sparkles } from "lucide-react";
import { ROUTES } from "../../lib/routes.js";

const ACTIONS = [
  { label: "Learning Spaces", to: ROUTES.learningSpaces, icon: BookOpen },
  { label: "Timetable", to: ROUTES.timetable, icon: CalendarDays },
  { label: "Take a Quiz", to: ROUTES.quizHome, icon: BrainCircuit },
  { label: "Quiz History", to: ROUTES.quizHistory, icon: History },
  { label: "Analytics", to: ROUTES.analytics, icon: LineChart },
  { label: "Recommendations", to: ROUTES.recommendations, icon: Sparkles },
];

export default function QuickNavigation() {
  return (
    <div className="rounded-2xl border border-ink-400/20 bg-white p-4 sm:p-6 shadow-sm mt-4 sm:mt-6">
      <h3 className="font-bold text-ink-900 text-[13px] sm:text-[15px] mb-3 sm:mb-4">Quick Navigation</h3>
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-4">
        {ACTIONS.map(({ label, to, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            className="flex flex-col items-center gap-2 sm:gap-3 rounded-xl border border-ink-400/10 px-2 sm:px-3 py-3 sm:py-5 text-center transition-all hover:border-brand-400 hover:shadow-md"
          >
            <span className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <Icon size={16} aria-hidden="true" className="sm:w-[18px] sm:h-[18px]" />
            </span>
            <span className="text-[9px] sm:text-[11px] font-bold text-ink-900 leading-tight">{label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
