import { Link } from "react-router-dom";
import { CalendarX2, ArrowRight } from "lucide-react";
import Card from "../common/Card.jsx";
import Skeleton from "../common/Skeleton.jsx";
import EmptyState from "../common/EmptyState.jsx";
import ErrorState from "../common/ErrorState.jsx";
import { cn } from "../../lib/cn.js";
import { ROUTES } from "../../lib/routes.js";

const STATUS_STYLES = {
  completed: "bg-focus-100 text-focus-500",
  current: "bg-brand-50 text-brand-600",
  upcoming: "bg-surface-sunken text-ink-400",
};

const STATUS_LABEL = {
  completed: "Done",
  current: "Now",
  upcoming: "Upcoming",
};

export default function TodaysSchedule({ schedule, status, error, onRetry }) {
  return (
    <Card>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-semibold">Today's Schedule</h2>
        <Link
          to={ROUTES.timetable}
          className="flex items-center gap-1 text-xs font-medium text-brand-600 hover:underline"
        >
          Full timetable <ArrowRight size={12} />
        </Link>
      </div>

      {status === "loading" && (
        <div className="space-y-3">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-14 w-full" />
          ))}
        </div>
      )}

      {status === "error" && <ErrorState message="Unable to load today's schedule." onRetry={onRetry} />}

      {status === "success" && schedule.length === 0 && (
        <EmptyState
          icon={CalendarX2}
          message="No schedule available for today."
          actionLabel="Plan today's study session"
          onAction={() => {}}
        />
      )}

      {status === "success" && schedule.length > 0 && (
        <ul className="space-y-2">
          {schedule.map((item) => (
            <li
              key={item.id}
              className={cn(
                "flex items-center justify-between gap-3 rounded-xl border border-ink-400/10 px-3 py-2.5",
                item.status === "current" && "border-brand-200 bg-brand-50/40"
              )}
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-ink-900">{item.subject}</p>
                <p className="truncate text-xs text-ink-400">{item.topic}</p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <span className="text-xs text-ink-600">
                  {item.startTime}–{item.endTime}
                </span>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[11px] font-medium",
                    STATUS_STYLES[item.status]
                  )}
                >
                  {STATUS_LABEL[item.status]}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
