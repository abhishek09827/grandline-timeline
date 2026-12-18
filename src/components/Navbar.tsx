import { Compass, Download, Film, RotateCcw, Shield, ShieldAlert, Upload } from 'lucide-react';
import { useRef, useState } from 'react';
import type { UserProgress } from '../types/timeline';

interface NavbarProps {
  spoilerProtection: boolean;
  onToggleSpoiler: () => void;
  progress: UserProgress;
  onImportProgress: (json: string) => boolean;
  onResetProgress: () => void;
}

export function Navbar({
  spoilerProtection,
  onToggleSpoiler,
  progress,
  onImportProgress,
  onResetProgress,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [importStatus, setImportStatus] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `grandline-timeline-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMenuOpen(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = onImportProgress(String(reader.result ?? ''));
      setImportStatus(ok ? 'Logbook imported!' : 'Invalid progress file.');
      setTimeout(() => setImportStatus(null), 3000);
    };
    reader.readAsText(file);
    e.target.value = '';
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-ocean-border/80 bg-ocean-deep/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-3 min-w-0 group">
          <div className="w-9 h-9 rounded-lg bg-ocean-panel border border-gold/50 flex items-center justify-center shrink-0 gold-glow group-hover:border-gold-bright transition-colors">
            <svg className="w-6 h-6" viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <circle cx="24" cy="24" r="18" stroke="#d4af37" strokeWidth="2" />
              <polygon points="24,6 28,22 24,24 20,22" fill="#f5c542" />
              <polygon points="24,42 28,26 24,24 20,26" fill="#38bdf8" />
              <circle cx="24" cy="24" r="3" fill="#f3e5ab" />
            </svg>
          </div>
          <div className="truncate">
            <div className="font-display font-bold tracking-wider text-sm sm:text-base text-parchment leading-tight truncate">
              GRANDLINE TIMELINE
            </div>
            <div className="text-[11px] text-ocean-sky tracking-wide uppercase">
              Every Episode. Every Adventure.
            </div>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm text-slate-300">
          <a href="#story-buildup" className="hover:text-gold-bright transition-colors">
            Story Buildup
          </a>
          <a href="#crews" className="hover:text-gold-bright transition-colors">
            Crews
          </a>
          <a href="#sagas" className="hover:text-gold-bright transition-colors">
            Sagas
          </a>
          <a href="#timeline" className="hover:text-gold-bright transition-colors">
            Timeline
          </a>
          <a
            href="#movies-specials"
            className="hover:text-gold-bright transition-colors flex items-center gap-1.5"
          >
            <Film className="w-3.5 h-3.5 text-gold" />
            Movies &amp; Specials
          </a>
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          {importStatus && (
            <span className="hidden sm:inline text-xs text-gold-bright bg-ocean-panel border border-gold/40 px-2.5 py-1 rounded">
              {importStatus}
            </span>
          )}

          <button
            type="button"
            onClick={onToggleSpoiler}
            title={
              spoilerProtection
                ? 'Spoiler Shield Active: Unwatched episodes ahead of your progress are masked'
                : 'Spoiler Shield Off: All episode details visible'
            }
            className={`px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
              spoilerProtection
                ? 'bg-canon/20 border-canon/60 text-emerald-300 hover:bg-canon/30'
                : 'bg-ocean-panel border-ocean-border text-slate-400 hover:text-slate-200'
            }`}
          >
            {spoilerProtection ? (
              <Shield className="w-3.5 h-3.5" />
            ) : (
              <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
            )}
            <span className="hidden sm:inline">
              {spoilerProtection ? 'Spoiler Shield: ON' : 'Spoiler Shield: OFF'}
            </span>
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="px-3 py-1.5 rounded-lg border border-ocean-border bg-ocean-panel hover:border-gold/50 text-xs font-medium text-parchment flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5 text-gold" />
              <span className="hidden sm:inline">Logbook</span>
            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-2 w-52 rounded-lg bg-ocean-panel border border-ocean-border shadow-2xl py-1.5 z-50">
                <button
                  type="button"
                  onClick={handleExport}
                  className="w-full px-3.5 py-2 text-left text-xs text-slate-200 hover:bg-ocean-navy flex items-center gap-2 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-ocean-sky" />
                  Export Progress (JSON)
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full px-3.5 py-2 text-left text-xs text-slate-200 hover:bg-ocean-navy flex items-center gap-2 cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5 text-gold" />
                  Import Progress (JSON)
                </button>
                <div className="my-1 border-t border-ocean-border" />
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm('Reset all watched episodes and movie progress?')) {
                      onResetProgress();
                    }
                    setMenuOpen(false);
                  }}
                  className="w-full px-3.5 py-2 text-left text-xs text-rose-300 hover:bg-ocean-navy flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset Logbook
                </button>
              </div>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
