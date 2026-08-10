import { Link } from "react-router-dom";
import { ClipboardList, ArrowRight } from "lucide-react";
import Card from "../common/Card.jsx";
import Skeleton from "../common/Skeleton.jsx";
import EmptyState from "../common/EmptyState.jsx";
import ErrorState from "../common/ErrorState.jsx";
import { ROUTES } from "../../lib/routes.js";

function formatDate(iso) {
  return new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

export default function RecentQuizResults({ results, status, error, onRetry }) {
  return (
    <Card>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-semibold">Recent Quiz Results</h2>
        <Link
          to={ROUTES.quizHistory}
          className="flex items-center gap-1 text-xs font-medium text-brand-600 hover:underline"
        >
          View history <ArrowRight size={12} />
        </Link>
      </div>

      {status === "loading" && (
        <div className="space-y-3">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-14 w-full" />
          ))}
        </div>
      )}

      {status === "error" && <ErrorState message="Unable to load recent quiz results." onRetry={onRetry} />}

      {status === "success" && results.length === 0 && (
        <EmptyState
          icon={ClipboardList}
          message="Complete your first quiz to see your results here."
          actionLabel="Take a quiz"
          onAction={() => {}}
        />
      )}

      {status === "success" && results.length > 0 && (
        <>
          {/* Table on md+ */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-xs uppercase tracking-wide text-ink-400">
                  <th className="pb-2 font-medium">Subject / Topic</th>
                  <th className="pb-2 font-medium">Score</th>
                  <th className="pb-2 font-medium">Accuracy</th>
                  <th className="pb-2 font-medium">Date</th>
                  <th className="pb-2 font-medium">Time</th>
                </tr>
              </thead>
              <tbody>
                {results.map((r) => (
                  <tr key={r.id} className="border-t border-ink-400/10">
                    <td className="py-2.5">
                      <p className="font-medium text-ink-900">{r.subject}</p>
                      <p className="text-xs text-ink-400">{r.topic}</p>
                    </td>
                    <td className="py-2.5 text-ink-600">
                      {r.score}/{r.totalMarks}
                    </td>
                    <td className="py-2.5 text-ink-600">{r.accuracy}%</td>
                    <td className="py-2.5 text-ink-600">{formatDate(r.attemptDate)}</td>
                    <td className="py-2.5 text-ink-600">{r.timeTakenMinutes}m</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Cards on mobile */}
          <ul className="space-y-2 md:hidden">
            {results.map((r) => (
              <li key={r.id} className="rounded-xl border border-ink-400/10 p-3">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-ink-900">{r.subject}</p>
                    <p className="text-xs text-ink-400">{r.topic}</p>
                  </div>
                  <span className="text-sm font-semibold text-ink-900">
                    {r.score}/{r.totalMarks}
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-3 text-xs text-ink-600">
                  <span>{r.accuracy}% accuracy</span>
                  <span>·</span>
                  <span>{formatDate(r.attemptDate)}</span>
                  <span>·</span>
                  <span>{r.timeTakenMinutes}m</span>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </Card>
  );
}
