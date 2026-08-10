import Card from "../common/Card.jsx";
import Skeleton from "../common/Skeleton.jsx";
import ErrorState from "../common/ErrorState.jsx";

// Signature element: a radial "study ring" — deliberately the one bold
// visual moment on the page, built from the project's actual progress
// figure rather than a decorative gauge.
export default function LearningProgress({ percentage, status, error, onRetry }) {
  const clamped = Math.max(0, Math.min(100, percentage ?? 0));
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <Card className="flex flex-col items-center text-center">
      <h2 className="mb-4 self-start text-base font-semibold">Learning Progress</h2>

      {status === "loading" && <Skeleton className="h-36 w-36 rounded-full" />}

      {status === "error" && <ErrorState message="Unable to load your progress." onRetry={onRetry} />}

      {status === "success" && (
        <>
          <div className="relative flex h-36 w-36 items-center justify-center">
            <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
              <circle cx="60" cy="60" r="54" fill="none" stroke="#EEF0F7" strokeWidth="10" />
              <circle
                cx="60"
                cy="60"
                r="54"
                fill="none"
                stroke="#0EA5A0"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                className="transition-[stroke-dashoffset] duration-700 ease-out motion-reduce:transition-none"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-3xl font-semibold text-ink-900">{clamped}%</span>
              <span className="text-xs text-ink-400">overall</span>
            </div>
          </div>
          <p className="mt-3 text-xs text-ink-600">
            Based on progress across your active learning spaces.
          </p>
        </>
      )}
    </Card>
  );
}
