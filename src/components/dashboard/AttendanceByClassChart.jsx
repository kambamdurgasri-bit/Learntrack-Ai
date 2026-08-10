import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";

export default function AttendanceByClassChart({ data, isLoading }) {
  // Using learningSpaces as the bar chart data
  const chartData = data?.learningSpaces?.items ?? [];

  return (
    <div className="w-full">
      <h2 className="text-sm sm:text-base lg:text-lg font-bold text-ink-900 mb-3 sm:mb-5">Learning Progress Summary</h2>
      <div className="h-[180px] sm:h-[200px] lg:h-[220px] w-full">
        {isLoading ? (
          <div className="flex h-full items-center justify-center">
            <span className="text-sm text-ink-400">Loading chart...</span>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E9E3FF" />
              <XAxis
                dataKey="subject"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#A3AED0", fontSize: 11 }}
                dy={10}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#A3AED0", fontSize: 11 }}
              />
              <Tooltip
                cursor={{ fill: '#F4F2FF' }}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
              />
              <Bar dataKey="progress" fill="#A89BFC" radius={[4, 4, 0, 0]} barSize={32} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
