export default function EmptyState({ icon: Icon, message, actionLabel, onAction }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-6 text-center">
      {Icon && <Icon size={20} className="text-ink-400" aria-hidden="true" />}
      <p className="text-sm text-ink-600">{message}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-1 text-xs font-medium text-brand-600 hover:underline"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
