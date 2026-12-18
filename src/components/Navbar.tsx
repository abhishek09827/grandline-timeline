import { Compass, Download, RotateCcw, Shield, ShieldAlert, Upload } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { UserProgress } from '../types/timeline';

interface NavbarProps {
  spoilerProtection: boolean;
  onToggleSpoiler: () => void;
  progress: UserProgress;
  onImportProgress: (json: string) => boolean;
  onResetProgress: () => void;
}

const NAV_ITEMS = [
  { id: 'story-buildup', label: 'Story Buildup' },
  { id: 'crews', label: 'Crews' },
  { id: 'sagas', label: 'Sagas' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'movies-specials', label: 'Movies & Specials' },
];

export function Navbar({
  spoilerProtection,
  onToggleSpoiler,
  progress,
  onImportProgress,
  onResetProgress,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [importStatus, setImportStatus] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const ids = NAV_ITEMS.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: 0,
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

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
        backgroundColor: 'rgba(7, 15, 28, 0.9)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Logo (Cinzel) + Tagline */}
        <a href="#top" className="flex items-center gap-3 min-w-0 min-h-[44px]">
          <div
            className="w-9 h-9 rounded-lg border flex items-center justify-center shrink-0"
            style={{
              backgroundColor: 'var(--surface-2)',
              borderColor: 'var(--border)',
            }}
          >
            <svg className="w-5 h-5" viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <circle cx="24" cy="24" r="18" stroke="var(--gold)" strokeWidth="2" />
              <polygon points="24,6 28,22 24,24 20,22" fill="var(--gold)" />
              <polygon points="24,42 28,26 24,24 20,26" fill="var(--info)" />
              <circle cx="24" cy="24" r="3" fill="var(--text)" />
            </svg>
          </div>
          <div className="truncate">
            <div
              className="font-display font-bold tracking-wider text-sm sm:text-base leading-tight truncate"
              style={{ color: 'var(--text)' }}
            >
              GRANDLINE TIMELINE
            </div>
            <div
              className="text-[11px] font-medium truncate"
              style={{ color: 'var(--text-muted)' }}
            >
              Every Episode. Every Adventure.
            </div>
          </div>
        </a>

        {/* Center: Nav with IntersectionObserver Gold Active Underline */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-6 text-sm font-medium h-full"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="relative h-full flex items-center transition-colors hover:text-[var(--text)]"
                style={{
                  color: isActive ? 'var(--text)' : 'var(--text-muted)',
                }}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full"
                    style={{ backgroundColor: 'var(--gold)' }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Quiet 36px Desktop / 44px Mobile Pills */}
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
            onClick={onToggleSpoiler}
            title={
              spoilerProtection
                ? 'Spoiler Shield Active: Unwatched episodes ahead of your progress are masked'
                : 'Spoiler Shield Off: All episode details visible'
            }
            className="min-h-[44px] sm:min-h-0 sm:h-9 px-3 rounded-full border text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer hover:bg-[var(--surface-3)]"
            style={{
              backgroundColor: 'var(--surface-2)',
              borderColor: 'var(--border-subtle)',
              color: spoilerProtection ? 'var(--text)' : 'var(--text-muted)',
            }}
          >
            {spoilerProtection ? (
              <>
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: 'var(--success)' }}
                />
                <Shield className="w-3.5 h-3.5 shrink-0 sm:hidden" />
              </>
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
              className="min-h-[44px] sm:min-h-0 sm:h-9 px-3 rounded-full border text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer hover:bg-[var(--surface-3)]"
              style={{
                backgroundColor: 'var(--surface-2)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text)',
              }}
            >
              <Compass className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--info)' }} />
              <span className="hidden sm:inline">Logbook</span>
            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-2 w-56 surface-card py-1.5 z-50">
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
                <div className="my-1 border-t" style={{ borderColor: 'var(--border-subtle)' }} />
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm('Reset all watched episodes and movie progress?')) {
                      onResetProgress();
                    }
                    setMenuOpen(false);
                  }}
                  className="w-full min-h-[44px] px-3.5 py-2 text-left text-xs font-medium flex items-center gap-2 cursor-pointer hover:bg-[var(--surface-2)]"
                  style={{ color: 'var(--text-muted)' }}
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
