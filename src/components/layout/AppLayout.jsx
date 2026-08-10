import { useState } from "react";
import Sidebar from "./Sidebar.jsx";
import Header from "./Header.jsx";
import { cn } from "../../lib/cn.js";

// Shared shell for every authenticated page (Dashboard + all other
// modules once built). Owns the responsive sidebar/drawer behavior so
// individual pages don't reimplement it.
export default function AppLayout({ children }) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="flex h-screen w-full bg-white font-body text-ink-600 overflow-hidden">
      {/* Desktop sidebar — fixed width, hidden below lg */}
      <Sidebar className="hidden w-[240px] xl:w-[260px] shrink-0 lg:flex" />

      {/* Mobile drawer overlay */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setMobileNavOpen(false)}
            aria-hidden="true"
          />
          <Sidebar
            className={cn("absolute left-0 top-0 h-full w-[260px] shadow-2xl bg-white z-50")}
            onNavigate={() => setMobileNavOpen(false)}
          />
        </div>
      )}

      {/* Main content column */}
      <div className="flex min-w-0 flex-1 flex-col h-full bg-[#F9FAFC] overflow-hidden">
        <Header onMenuClick={() => setMobileNavOpen(true)} />
        <main className="flex-1 overflow-y-auto no-scrollbar px-3 py-3 sm:px-5 sm:py-4 lg:px-6 lg:py-5 xl:px-8 xl:py-6">
          {children}
        </main>
      </div>
    </div>
  );
}
