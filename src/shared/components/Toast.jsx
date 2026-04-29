export default function Toast({ message, onClose }) {
  if (!message) {
    return null;
  }

  return (
    <div className="fixed right-4 bottom-4 z-50 w-full max-w-sm rounded-3xl bg-emerald-600 px-5 py-4 text-white shadow-2xl ring-1 ring-white/10 sm:right-6">
      <div className="flex items-start justify-between gap-4">
        <p className="text-sm leading-6">{message}</p>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full bg-white/10 px-2 py-1 text-sm font-semibold text-white transition hover:bg-white/20"
          aria-label="Dismiss notification"
        >
          ×
        </button>
      </div>
    </div>
  );
}
