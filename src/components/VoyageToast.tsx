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
      <div className="rounded-xl bg-ocean-panel/95 backdrop-blur-md border border-gold/70 shadow-2xl p-3.5 flex items-center gap-3.5 gold-glow">
        <div className="w-12 h-12 rounded-lg bg-ocean-deep border border-ocean-border flex items-center justify-center shrink-0 overflow-hidden">
          {toast.image ? (
            <img
              src={toast.image}
              alt=""
              className="w-11 h-11 object-contain animate-stamp-slam"
            />
          ) : toast.kind === 'saga' || toast.kind === 'arc' ? (
            <Award className="w-6 h-6 text-gold-bright animate-stamp-slam" />
          ) : (
            <CheckCircle2 className="w-6 h-6 text-emerald-400 animate-stamp-slam" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="font-display text-xs font-bold uppercase tracking-wider text-gold-bright truncate">
            {toast.title}
          </div>
          <div className="text-xs text-slate-200 truncate mt-0.5">
            {toast.subtitle}
          </div>
        </div>

        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="p-1 text-slate-400 hover:text-parchment cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
