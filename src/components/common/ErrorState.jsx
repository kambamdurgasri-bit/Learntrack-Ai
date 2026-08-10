import { AlertTriangle, RotateCcw } from "lucide-react";

export default function ErrorState({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-6 text-center">
      <AlertTriangle size={20} className="text-danger-500" aria-hidden="true" />
      <p className="text-sm text-ink-600">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-1 inline-flex items-center gap-1.5 rounded-lg border border-ink-400/20 px-3 py-1.5 text-xs font-medium text-ink-900 hover:bg-surface-sunken"
        >
          <RotateCcw size={13} /> Retry
        </button>
      )}
    </div>
  );
}
