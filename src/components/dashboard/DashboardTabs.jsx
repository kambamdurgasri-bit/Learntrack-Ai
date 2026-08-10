export default function DashboardTabs({ data, isLoading }) {
  // Tab bar
  return (
    <div className="w-full">
      <div className="flex items-center flex-wrap gap-0 text-sm font-medium border-b border-ink-400/20 mb-4 sm:mb-6 relative">
        <button className="px-4 sm:px-6 py-2 sm:py-2.5 border-t border-l border-r border-ink-400/20 text-brand-700 bg-white rounded-t-xl -mb-[1px] relative z-10 font-bold text-xs sm:text-sm">
          Learning Overview
        </button>
        <button className="px-4 sm:px-6 py-2 sm:py-2.5 text-ink-400 hover:text-ink-600 text-xs sm:text-sm">
          Past Month Overview
        </button>
        <div className="ml-auto text-[10px] sm:text-xs text-ink-400 pb-2 pr-1">
          *Total Quizzes: {isLoading ? "..." : data?.quizStats?.totalQuizzes ?? 0}
        </div>
      </div>

      {/* Stats grid: 2×2 on mobile → 4×1 on sm+ */}
      <div className="grid grid-cols-2 sm:grid-cols-4 bg-white rounded-2xl border border-ink-400/20 shadow-sm overflow-hidden">
        {/* Stat 1 */}
        <div className="flex flex-col items-center justify-center py-6 sm:py-8 border-b sm:border-b-0 border-r border-ink-400/15">
          {isLoading ? (
            <div className="h-8 w-10 bg-ink-400/10 rounded animate-pulse mb-2" />
          ) : (
            <span className="text-[26px] sm:text-[30px] lg:text-[34px] font-bold text-ink-900 leading-none mb-2">
              {data?.learningSpaces?.total ?? 0}
            </span>
          )}
          <span className="text-[10px] sm:text-[11px] text-ink-400 text-center px-2">Total Learning Spaces</span>
        </div>
        {/* Stat 2 */}
        <div className="flex flex-col items-center justify-center py-6 sm:py-8 border-b sm:border-b-0 sm:border-r border-ink-400/15">
          {isLoading ? (
            <div className="h-8 w-10 bg-ink-400/10 rounded animate-pulse mb-2" />
          ) : (
            <span className="text-[26px] sm:text-[30px] lg:text-[34px] font-bold text-ink-900 leading-none mb-2">
              {data?.quizStats?.totalQuizzes ?? 0}
            </span>
          )}
          <span className="text-[10px] sm:text-[11px] text-ink-400 text-center px-2">Total Quizzes</span>
        </div>
        {/* Stat 3 */}
        <div className="flex flex-col items-center justify-center py-6 sm:py-8 border-r border-ink-400/15">
          {isLoading ? (
            <div className="h-8 w-10 bg-ink-400/10 rounded animate-pulse mb-2" />
          ) : (
            <span className="text-[26px] sm:text-[30px] lg:text-[34px] font-bold text-ink-900 leading-none mb-2">
              {data?.quizStats?.averageScore ?? 0}%
            </span>
          )}
          <span className="text-[10px] sm:text-[11px] text-ink-400 text-center px-2">Average Score</span>
        </div>
        {/* Stat 4 */}
        <div className="flex flex-col items-center justify-center py-6 sm:py-8">
          {isLoading ? (
            <div className="h-8 w-10 bg-ink-400/10 rounded animate-pulse mb-2" />
          ) : (
            <span className="text-[26px] sm:text-[30px] lg:text-[34px] font-bold text-ink-900 leading-none mb-2">
              {data?.learningProgress?.overallPercentage ?? 0}%
            </span>
          )}
          <span className="text-[10px] sm:text-[11px] text-ink-400 text-center px-2">Progress %</span>
        </div>
      </div>
    </div>
  );
}
