import { Award, CheckCircle2, X } from 'lucide-react';

export interface ToastPayload {
  id: number;
  title: string;
  subtitle: string;
  kind: 'episode' | 'arc' | 'saga' | 'movie';
  image?: string;
}

interface VoyageToastProps {
  toast: ToastPayload | null;
  onDismiss: () => void;
}

export function VoyageToast({ toast, onDismiss }: VoyageToastProps) {
  if (!toast) return null;

  return (
    <div
      key={toast.id}
      className="fixed bottom-5 right-5 z-50 max-w-sm w-[calc(100%-2.5rem)] animate-toast-pop"
    >
      <div
        className="surface-card p-3.5 flex items-center gap-3.5"
        style={{ borderColor: 'var(--success)' }}
      >
        <div
          className="w-12 h-12 rounded-lg border flex items-center justify-center shrink-0 overflow-hidden"
          style={{
            backgroundColor: 'var(--surface-2)',
            borderColor: 'var(--border)',
          }}
        >
          {toast.image ? (
            <img
              src={toast.image}
              alt=""
              className="w-10 h-10 object-contain animate-stamp-slam"
            />
          ) : toast.kind === 'saga' || toast.kind === 'arc' ? (
            <Award
              className="w-6 h-6 animate-stamp-slam"
              style={{ color: 'var(--gold)' }}
            />
          ) : (
            <CheckCircle2
              className="w-6 h-6 animate-stamp-slam"
              style={{ color: 'var(--success)' }}
            />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div
            className="text-xs font-bold uppercase tracking-wider truncate"
            style={{ color: 'var(--success-text)' }}
          >
            {toast.title}
          </div>
          <div
            className="text-xs truncate mt-0.5"
            style={{ color: 'var(--text-muted)' }}
          >
            {toast.subtitle}
          </div>
        </div>

        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="min-w-[36px] min-h-[36px] flex items-center justify-center cursor-pointer shrink-0"
          style={{ color: 'var(--text-muted)' }}
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
