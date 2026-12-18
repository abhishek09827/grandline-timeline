import { Compass, Download, Moon, RotateCcw, Shield, ShieldAlert, Sun, Upload } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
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
  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : false
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onSystemChange = (e: MediaQueryListEvent) => {
      if (!localStorage.getItem('grandline-theme')) {
        document.documentElement.classList.toggle('dark', e.matches);
        setIsDark(e.matches);
      }
    };
    mq.addEventListener('change', onSystemChange);
    return () => mq.removeEventListener('change', onSystemChange);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('grandline-theme', next ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  };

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
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--surface) 92%, transparent)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Left: Logo + Tagline */}
        <a href="#top" className="flex items-center gap-2.5 min-w-0 min-h-[44px]">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border"
            style={{
              backgroundColor: 'var(--surface-2)',
              borderColor: 'var(--border)',
            }}
          >
            <svg className="w-5 h-5" viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <circle cx="24" cy="24" r="18" stroke="var(--text)" strokeWidth="2.2" />
              <polygon points="24,7 28,22 24,24 20,22" fill="var(--primary)" />
              <polygon points="24,41 28,26 24,24 20,26" fill="var(--info)" />
              <circle cx="24" cy="24" r="3" fill="var(--gold)" />
            </svg>
          </div>
          <div className="truncate">
            <div
              className="font-logo text-lg sm:text-xl tracking-wide leading-none truncate"
              style={{ color: 'var(--text)' }}
            >
              GrandLine Timeline
            </div>
            <div
              className="text-[11px] font-medium truncate mt-0.5"
              style={{ color: 'var(--text-muted)' }}
            >
              Every Episode. Every Adventure.
            </div>
          </div>
        </a>

        {/* Center: Clean Navigation */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-5 text-sm font-medium"
          style={{ color: 'var(--text-muted)' }}
        >
          <a href="#story-buildup" className="hover:text-[var(--info)] transition-colors py-2">
            Story Buildup
          </a>
          <a href="#crews" className="hover:text-[var(--info)] transition-colors py-2">
            Crews
          </a>
          <a href="#sagas" className="hover:text-[var(--info)] transition-colors py-2">
            Sagas
          </a>
          <a href="#timeline" className="hover:text-[var(--info)] transition-colors py-2">
            Timeline
          </a>
          <a href="#movies-specials" className="hover:text-[var(--info)] transition-colors py-2">
            Movies &amp; Specials
          </a>
        </nav>

        {/* Right: Quiet Pill Controls + Theme Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          {importStatus && (
            <span
              className="hidden sm:inline text-xs font-medium px-2.5 py-1 rounded-full border"
              style={{
                backgroundColor: 'var(--surface-2)',
                borderColor: 'var(--border)',
                color: 'var(--text)',
              }}
            >
              {importStatus}
            </span>
          )}

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light parchment mode' : 'Switch to dark mode'}
            title={isDark ? 'Light Parchment Mode' : 'Dark Logbook Mode'}
            className="min-w-[44px] min-h-[44px] px-2.5 rounded-full border flex items-center justify-center transition-colors cursor-pointer"
            style={{
              backgroundColor: 'var(--surface-2)',
              borderColor: 'var(--border)',
              color: 'var(--text)',
            }}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onToggleSpoiler}
            title={
              spoilerProtection
                ? 'Spoiler Shield Active: Unwatched episodes ahead of your progress are masked'
                : 'Spoiler Shield Off: All episode details visible'
            }
            className="min-h-[44px] px-3.5 rounded-full border text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            style={
              spoilerProtection
                ? {
                    backgroundColor: 'var(--success-soft)',
                    borderColor: 'var(--success)',
                    color: 'var(--success-text)',
                  }
                : {
                    backgroundColor: 'var(--surface-2)',
                    borderColor: 'var(--border)',
                    color: 'var(--text-muted)',
                  }
            }
          >
            {spoilerProtection ? (
              <Shield className="w-3.5 h-3.5 shrink-0" />
            ) : (
              <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
            )}
            <span className="hidden sm:inline">
              {spoilerProtection ? 'Spoiler Shield: ON' : 'Spoiler Shield: OFF'}
            </span>
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              className="min-h-[44px] px-3.5 rounded-full border text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              style={{
                backgroundColor: 'var(--surface-2)',
                borderColor: 'var(--border)',
                color: 'var(--text)',
              }}
            >
              <Compass className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--info)' }} />
              <span className="hidden sm:inline">Logbook</span>
            </button>

            {menuOpen && (
              <div
                className="absolute right-0 mt-2 w-56 map-card py-1.5 z-50"
              >
                <button
                  type="button"
                  onClick={handleExport}
                  className="w-full min-h-[44px] px-3.5 py-2 text-left text-xs font-medium flex items-center gap-2 cursor-pointer hover:bg-[var(--surface-2)]"
                  style={{ color: 'var(--text)' }}
                >
                  <Download className="w-3.5 h-3.5" style={{ color: 'var(--info)' }} />
                  Export Progress (JSON)
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full min-h-[44px] px-3.5 py-2 text-left text-xs font-medium flex items-center gap-2 cursor-pointer hover:bg-[var(--surface-2)]"
                  style={{ color: 'var(--text)' }}
                >
                  <Upload className="w-3.5 h-3.5" style={{ color: 'var(--info)' }} />
                  Import Progress (JSON)
                </button>
                <div className="my-1 border-t" style={{ borderColor: 'var(--border)' }} />
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm('Reset all watched episodes and movie progress?')) {
                      onResetProgress();
                    }
                    setMenuOpen(false);
                  }}
                  className="w-full min-h-[44px] px-3.5 py-2 text-left text-xs font-medium flex items-center gap-2 cursor-pointer hover:bg-[var(--surface-2)]"
                  style={{ color: 'var(--primary)' }}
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
