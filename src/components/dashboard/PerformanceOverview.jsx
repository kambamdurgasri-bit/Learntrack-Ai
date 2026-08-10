import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import Card from "../common/Card.jsx";
import Skeleton from "../common/Skeleton.jsx";
import ErrorState from "../common/ErrorState.jsx";
import EmptyState from "../common/EmptyState.jsx";
import { cn } from "../../lib/cn.js";

const TREND_META = {
  up: { icon: TrendingUp, label: "Trending up", cls: "text-focus-500 bg-focus-100" },
  down: { icon: TrendingDown, label: "Trending down", cls: "text-danger-500 bg-danger-100" },
  flat: { icon: Minus, label: "Holding steady", cls: "text-ink-400 bg-surface-sunken" },
};

export default function PerformanceOverview({ summary, status, error, onRetry }) {
  const trend = TREND_META[summary?.trend] ?? TREND_META.flat;
  const TrendIcon = trend.icon;
  const hasData = (summary?.weeklyScores?.length ?? 0) > 0;

  return (
    <Card>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-semibold">Overall Performance</h2>
        {status === "success" && hasData && (
          <span className={cn("flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium", trend.cls)}>
            <TrendIcon size={12} /> {trend.label}
          </span>
        )}
      </div>

      {status === "loading" && <Skeleton className="h-48 w-full" />}

      {status === "error" && <ErrorState message="Unable to load your performance overview." onRetry={onRetry} />}

      {status === "success" && !hasData && (
        <EmptyState message="Complete more learning activities to see your performance." />
      )}

      {status === "success" && hasData && (
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={summary.weeklyScores} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="performanceFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4F46E5" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#4F46E5" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke="#EEF0F7" />
              <XAxis
                dataKey="label"
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 11, fill: "#8A90A3" }}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                width={32}
                tick={{ fontSize: 11, fill: "#8A90A3" }}
                domain={[0, 100]}
              />
              <Tooltip
                contentStyle={{ borderRadius: 12, border: "1px solid #EEF0F7", fontSize: 12 }}
                formatter={(value) => [`${value}%`, "Score"]}
              />
              <Area
                type="monotone"
                dataKey="score"
                stroke="#4F46E5"
                strokeWidth={2}
                fill="url(#performanceFill)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </Card>
  );
}
