import { Search, Bell, Menu, LogOut } from "lucide-react";
import { useAuthStore } from "../../store/useAuthStore.js";

export default function Header({ onMenuClick }) {
  const { user, logout } = useAuthStore();

  return (
    <header className="flex items-center justify-between gap-2 sm:gap-4 px-3 sm:px-5 py-3 lg:px-6 lg:py-4 bg-[#F9FAFC] border-b border-ink-400/10 shrink-0">
      {/* Left: Hamburger + Title */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        <button
          type="button"
          onClick={onMenuClick}
          className="flex-shrink-0 rounded-xl p-2 text-ink-600 hover:bg-white hover:shadow-sm transition-all lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </button>
        <div className="min-w-0">
          <p className="text-[11px] sm:text-[13px] font-medium text-ink-400 truncate">
            Welcome back
          </p>
          <h1 className="text-[18px] sm:text-[22px] lg:text-[26px] font-bold text-ink-900 leading-none truncate">
            {user?.name ?? "Student"}
          </h1>
        </div>
      </div>

      {/* Right: Icons */}
      <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
        {/* Notification bell */}
        <button
          type="button"
          className="relative flex-shrink-0 rounded-2xl bg-[#FF8F6B] p-2.5 sm:p-3 text-white shadow-md hover:bg-orange-500 transition-colors"
          aria-label="Notifications"
        >
          <Bell size={18} />
        </button>
      </div>
    </header>
  );
}
