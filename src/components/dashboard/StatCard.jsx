import { Link } from "react-router-dom";
import Card from "../common/Card.jsx";
import Skeleton from "../common/Skeleton.jsx";
import { cn } from "../../lib/cn.js";

export default function StatCard({ icon: Icon, label, value, suffix, to, tone = "brand", isLoading }) {
  const toneClasses = {
    brand: "bg-brand-50 text-brand-600",
    focus: "bg-focus-100 text-focus-500",
    spark: "bg-spark-100 text-spark-500",
  };

  const content = (
    <Card className="flex items-center gap-4 transition hover:shadow-none">
      <div className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-xl", toneClasses[tone])}>
        <Icon size={20} aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wide text-ink-400">{label}</p>
        {isLoading ? (
          <Skeleton className="mt-1.5 h-6 w-16" />
        ) : (
          <p className="mt-0.5 text-2xl font-semibold text-ink-900">
            {value}
            {suffix && <span className="text-base font-medium text-ink-400">{suffix}</span>}
          </p>
        )}
      </div>
    </Card>
  );

  if (to) {
    return (
      <Link to={to} className="block rounded-2xl" aria-label={`${label}: ${value}${suffix || ""}`}>
        {content}
      </Link>
    );
  }
  return content;
}
