import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";

export default function AttendanceOverviewChart({ data, isLoading }) {
  // Using the weeklyScores as "Attendance Overview"
  const chartData = data?.performanceSummary?.weeklyScores ?? [];

  return (
    <div className="w-full">
      <h2 className="text-sm sm:text-base lg:text-lg font-bold text-ink-900 mb-3 sm:mb-5">Overall Performance</h2>
      <div className="h-[180px] sm:h-[200px] lg:h-[220px] w-full">
        {isLoading ? (
          <div className="flex h-full items-center justify-center">
            <span className="text-sm text-ink-400">Loading chart...</span>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8B7BFA" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#8B7BFA" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E9E3FF" />
              <XAxis
                dataKey="label"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#A3AED0", fontSize: 11 }}
                dy={10}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#A3AED0", fontSize: 11 }}
                domain={['auto', 'auto']}
              />
              <Tooltip
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
              />
              <Area
                type="monotone"
                dataKey="score"
                stroke="#8B7BFA"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorScore)"
                activeDot={{ r: 6, fill: "#8B7BFA", stroke: "#FFF", strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
