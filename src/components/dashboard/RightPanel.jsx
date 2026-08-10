const STATUS_DOT = {
  completed: "bg-green-400",
  current: "bg-brand-500",
  upcoming: "bg-ink-400/40",
};

const STATUS_LABEL = {
  completed: "Completed",
  current: "In Progress",
  upcoming: "Upcoming",
};

function MiniCalendar() {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  // Day of week of the 1st (0=Sun, adjust so Mon=0)
  const firstDay = new Date(year, month, 1).getDay();
  const offset = firstDay === 0 ? 6 : firstDay - 1;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayDate = today.getDate();

  const cells = [];
  for (let i = 0; i < offset; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-ink-900 text-[15px]">Calendar</h3>
        <span className="text-xs text-ink-400">{monthNames[month]}, {year}</span>
      </div>
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-ink-400/10">
        <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-ink-400 mb-2">
          <div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
          <div className="text-accent-orange">Sun</div>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center text-[11px] text-ink-900">
          {cells.map((d, i) =>
            d === null ? (
              <div key={`empty-${i}`} />
            ) : d === todayDate ? (
              <div key={d} className="bg-brand-500 text-white rounded-full w-6 h-6 mx-auto flex items-center justify-center font-bold">
                {d}
              </div>
            ) : (
              <div key={d} className="py-0.5 hover:bg-brand-50 rounded-full cursor-pointer transition-colors">{d}</div>
            )
          )}
        </div>
      </div>
    </section>
  );
}

export default function RightPanel({ data, isLoading, inline = false }) {
  const schedule = data?.todaySchedule ?? [];
  const recentQuizzes = data?.recentQuizResults ?? [];
  const progress = data?.learningProgress?.overallPercentage ?? 0;
  const circumference = 2 * Math.PI * 30;

  const sections = (
    <>
      {/* Learning Progress Ring - with independent scrolling */}
      <section className="h-[200px] overflow-y-auto pr-2 shrink-0">
        <h3 className="font-bold text-ink-900 text-[13px] sm:text-[15px] mb-3 sm:mb-4">Learning Progress</h3>
        <div className="flex items-center gap-4 bg-[#F9FAFC] rounded-2xl p-4 border border-ink-400/10">
          <div className="relative w-[60px] h-[60px] sm:w-[70px] sm:h-[70px] shrink-0">
            <svg viewBox="0 0 70 70" className="w-full h-full -rotate-90">
              <circle cx="35" cy="35" r="30" fill="none" stroke="#E9E3FF" strokeWidth="6" />
              <circle
                cx="35" cy="35" r="30" fill="none"
                stroke="#8B7BFA" strokeWidth="6"
                strokeDasharray={circumference}
                strokeDashoffset={isLoading ? circumference : circumference * (1 - progress / 100)}
                strokeLinecap="round"
                style={{ transition: "stroke-dashoffset 1s ease" }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-[12px] font-bold text-ink-900">{isLoading ? "—" : `${progress}%`}</span>
            </div>
          </div>
          <div>
            <p className="text-[12px] sm:text-[13px] font-bold text-ink-900">Overall Progress</p>
            <p className="text-[10px] sm:text-[11px] text-ink-400 mt-1 leading-relaxed">
              Keep going! You're {isLoading ? "—" : `${progress}%`} through your journey.
            </p>
          </div>
        </div>
      </section>

      {/* Other sections - separate scrollable area */}
      <div className="flex-1 overflow-y-auto pr-2">
        {/* Calendar */}
        <MiniCalendar />

        {/* Today's Timetable */}
        <section>
          <h3 className="font-bold text-ink-900 text-[13px] sm:text-[15px] mb-3 sm:mb-4">Today's Timetable</h3>
          {isLoading ? (
            <div className="space-y-3">
              {[1,2,3].map(i => <div key={i} className="h-12 bg-ink-400/10 rounded-xl animate-pulse" />)}
            </div>
          ) : schedule.length === 0 ? (
            <p className="text-xs text-ink-400">No schedule for today.</p>
          ) : (
            <div className="flex flex-col gap-4 relative before:absolute before:left-[43px] before:top-3 before:bottom-3 before:w-[1px] before:bg-ink-400/15">
              {schedule.map((item) => (
                <div key={item.id} className="flex gap-3 relative z-10">
                  <div className="flex flex-col items-end w-9 shrink-0 pt-0.5">
                    <span className="text-[11px] font-bold text-ink-900">{item.startTime}</span>
                    <span className="text-[9px] text-ink-400 uppercase tracking-wider">{item.endTime}</span>
                  </div>
                  <div className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 shadow-[0_0_0_3px:white] ${STATUS_DOT[item.status] || "bg-ink-400/40"}`} />
                  <div className="flex flex-col flex-1">
                    <span className="text-[12px] font-bold text-ink-900 leading-tight">{item.subject}</span>
                    <span className="text-[10px] text-ink-400">{item.topic}</span>
                    <span className={`text-[9px] font-bold mt-0.5 ${item.status === "completed" ? "text-green-500" : item.status === "current" ? "text-brand-500" : "text-ink-400"}`}>
                      {STATUS_LABEL[item.status] || item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Recent Quiz Results */}
        <section>
          <h3 className="font-bold text-ink-900 text-[13px] sm:text-[15px] mb-3 sm:mb-4">Recent Quiz Results</h3>
          {isLoading ? (
            <div className="space-y-3">
              {[1,2,3].map(i => <div key={i} className="h-14 bg-ink-400/10 rounded-xl animate-pulse" />)}
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {recentQuizzes.map((quiz) => (
                <div key={quiz.id} className="p-3 rounded-xl bg-[#F9FAFC] border border-ink-400/10">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <span className="text-[12px] font-bold text-ink-900 block">{quiz.subject}</span>
                      <span className="text-[10px] text-ink-400">{quiz.topic}</span>
                    </div>
                    <span className="text-[15px] font-bold text-brand-600">{quiz.score}<span className="text-[10px] text-ink-400">/{quiz.totalMarks}</span></span>
                  </div>
                  <div className="h-1.5 rounded-full bg-ink-400/15 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-brand-400 transition-all duration-700"
                      style={{ width: `${quiz.accuracy}%` }}
                    />
                  </div>
                  <span className="text-[9px] text-ink-400 mt-1 block">{quiz.accuracy}% accuracy</span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  );

  // Inline mode: 2-col responsive grid for mobile/tablet
  if (inline) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        {sections}
      </div>
    );
  }

  // Sidebar mode: shown only on xl+
  return (
    <div className="w-[280px] xl:w-[300px] shrink-0 border-l border-ink-400/10 p-4 sm:p-6 flex flex-col gap-6 sm:gap-7 h-full overflow-hidden hidden xl:flex bg-white">
      {sections}
    </div>
  );
}
