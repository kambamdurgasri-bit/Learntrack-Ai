import { NavLink } from "react-router-dom";
import {
  LayoutGrid,
  BookOpen,
  CalendarDays,
  BrainCircuit,
  History,
  LineChart,
  Sparkles,
  User,
  GraduationCap,
  LogOut
} from "lucide-react";
import { ROUTES } from "../../lib/routes.js";
import { cn } from "../../lib/cn.js";
import { useAuthStore } from "../../store/useAuthStore.js";

const NAV_ITEMS = [
  { label: "Dashboard", to: ROUTES.dashboard, icon: LayoutGrid },
  { label: "Learning Spaces", to: ROUTES.learningSpaces, icon: BookOpen },
  { label: "Timetable", to: ROUTES.timetable, icon: CalendarDays },
  { label: "Topic Quiz", to: ROUTES.quizHome, icon: BrainCircuit },
  { label: "Quiz History", to: ROUTES.quizHistory, icon: History },
  { label: "Analytics", to: ROUTES.analytics, icon: LineChart },
  { label: "Recommendations", to: ROUTES.recommendations, icon: Sparkles },
  { label: "Profile", to: ROUTES.profile, icon: User },
];

export default function Sidebar({ className, onNavigate }) {
  const { user, logout } = useAuthStore();
  return (
    <nav
      aria-label="Primary"
      className={cn(
        "flex h-full flex-col gap-4 border-r border-ink-400/10 bg-white px-3 xl:px-4 py-6 xl:py-8",
        className
      )}
    >
      <div className="flex flex-col items-center gap-1.5 xl:gap-2 px-1 mb-2 xl:mb-4">
        <div className="relative">
          <GraduationCap size={40} className="text-[#FF8F6B] relative z-10" strokeWidth={1.5} />
        </div>
        <div className="flex flex-col items-center">
          <span className="font-display text-[11px] xl:text-sm font-bold tracking-wider text-ink-900">LEARNTRACK AI</span>
          <span className="text-[9px] xl:text-[10px] text-ink-400 mt-0.5 hidden xl:block">2/1 Mirpur, Dhaka-1212</span>
        </div>
      </div>

      <ul className="flex flex-1 flex-col gap-1">
        {NAV_ITEMS.map(({ label, to, icon: Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              onClick={onNavigate}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 py-2.5 pl-4 xl:pl-6 pr-3 text-[12px] xl:text-[13px] font-medium transition-colors relative",
                  isActive
                    ? "text-ink-900 bg-[#F6F5FC]"
                    : "text-ink-600 hover:bg-surface-sunken hover:text-ink-900"
                )
              }
              end={to === ROUTES.dashboard}
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#D3C8F2] rounded-r-sm" />
                  )}
                  <Icon size={16} strokeWidth={2} aria-hidden="true" className={isActive ? "text-ink-900" : "text-ink-400"} />
                  {label}
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>


    {/* Bottom Profile Section with Logout */}
    <div className="flex flex-col items-center justify-center pt-8 pb-4 border-t border-ink-400/10">
      {/* Profile avatar */}
      <div className="h-12 w-12 rounded-full overflow-hidden bg-brand-50 mb-2 border-2 border-white shadow-sm">
        <img src={user?.avatarUrl || `https://i.pravatar.cc/150?u=${user?.id}`} alt="Profile" className="h-full w-full object-cover" />
      </div>
      <span className="text-sm font-bold text-ink-900">{user?.name ?? "User"}</span>
      <span className="text-xs text-ink-400">{user?.role ?? "Member"}</span>
      {/* Logout button */}
      <button
        type="button"
        onClick={logout}
        className="mt-2 flex items-center gap-2 text-ink-800 hover:text-ink-900"
      >
        <LogOut size={16} />
        <span className="text-sm font-medium">Logout</span>
      </button>
    </div>
   </nav>
  );
}
