import { Filter, Search, Star, X } from 'lucide-react';
import { useState } from 'react';
import type { TimelineFilterType, WatchOrderMode } from '../types/timeline';

interface TimelineControlsProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  contentFilter: TimelineFilterType;
  onContentFilterChange: (f: TimelineFilterType) => void;
  watchOrderMode: WatchOrderMode;
  onWatchOrderChange: (mode: WatchOrderMode) => void;
  milestonesOnly: boolean;
  onToggleMilestonesOnly: () => void;
  onJumpToEpisode: (epNum: number) => void;
  maxEpisode: number;
}

const FILTER_OPTIONS: { value: TimelineFilterType; label: string }[] = [
  { value: 'all', label: 'All Content' },
  { value: 'canon', label: 'Canon' },
  { value: 'filler', label: 'Filler' },
  { value: 'mixed', label: 'Mixed' },
  { value: 'recap', label: 'Recap' },
  { value: 'optional', label: 'Movies & Specials' },
];

const WATCH_ORDER_OPTIONS: { value: WatchOrderMode; label: string }[] = [
  { value: 'chronological', label: 'Chronological (Full)' },
  { value: 'canon-only', label: 'Canon Only (No Filler)' },
  { value: 'canon-plus-movies', label: 'Canon + Movies' },
  { value: 'release', label: 'Broadcast Order' },
];

export function TimelineControls({
  searchQuery,
  onSearchChange,
  contentFilter,
  onContentFilterChange,
  watchOrderMode,
  onWatchOrderChange,
  milestonesOnly,
  onToggleMilestonesOnly,
  onJumpToEpisode,
  maxEpisode,
}: TimelineControlsProps) {
  const [jumpInput, setJumpInput] = useState('');

  const handleJumpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(jumpInput, 10);
    if (!Number.isNaN(num) && num >= 1 && num <= maxEpisode) {
      onJumpToEpisode(num);
      setJumpInput('');
    }
  };

  return (
    <div className="map-card p-4 sm:p-5 space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-center">
        {/* Search Input */}
        <div className="lg:col-span-5 relative">
          <Search
            className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ color: 'var(--text-muted)' }}
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search episodes, arcs, characters, locations, movies..."
            className="w-full min-h-[44px] pl-10 pr-10 py-2.5 rounded-lg border text-sm"
            style={{
              backgroundColor: 'var(--surface-2)',
              borderColor: 'var(--border)',
              color: 'var(--text)',
            }}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 min-w-[36px] min-h-[36px] flex items-center justify-center cursor-pointer"
              style={{ color: 'var(--text-muted)' }}
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Watch Order Mode */}
        <div className="lg:col-span-4 flex items-center gap-2">
          <label
            htmlFor="watch-order-select"
            className="text-xs font-semibold shrink-0"
            style={{ color: 'var(--text-muted)' }}
          >
            Watch Order:
          </label>
          <select
            id="watch-order-select"
            value={watchOrderMode}
            onChange={(e) => onWatchOrderChange(e.target.value as WatchOrderMode)}
            className="w-full min-h-[44px] px-3 py-2 rounded-lg border text-xs sm:text-sm cursor-pointer"
            style={{
              backgroundColor: 'var(--surface-2)',
              borderColor: 'var(--border)',
              color: 'var(--text)',
            }}
          >
            {WATCH_ORDER_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Quick Jump to Episode */}
        <form onSubmit={handleJumpSubmit} className="lg:col-span-3 flex items-center gap-2">
          <input
            type="number"
            min={1}
            max={maxEpisode}
            value={jumpInput}
            onChange={(e) => setJumpInput(e.target.value)}
            placeholder={`Jump to EP (1–${maxEpisode})`}
            className="w-full min-h-[44px] px-3 py-2 rounded-lg border text-xs sm:text-sm tabular-nums"
            style={{
              backgroundColor: 'var(--surface-2)',
              borderColor: 'var(--border)',
              color: 'var(--text)',
            }}
          />
          <button
            type="submit"
            className="min-h-[44px] min-w-[48px] px-3.5 py-2 rounded-lg border text-xs font-semibold shrink-0 transition-colors cursor-pointer hover:bg-[var(--info-soft)]"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--info)',
              color: 'var(--info)',
            }}
          >
            Go
          </button>
        </form>
      </div>

      {/* Filter Pills */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t"
        style={{ borderColor: 'var(--border)' }}
      >
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="text-xs font-medium flex items-center gap-1 mr-1"
            style={{ color: 'var(--text-muted)' }}
          >
            <Filter className="w-3.5 h-3.5" />
            Filter:
          </span>
          {FILTER_OPTIONS.map((opt) => {
            const active = contentFilter === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onContentFilterChange(opt.value)}
                className="min-h-[38px] px-3.5 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer"
                style={
                  active
                    ? {
                        backgroundColor: 'var(--info-soft)',
                        borderColor: 'var(--info)',
                        color: 'var(--info)',
                      }
                    : {
                        backgroundColor: 'var(--surface-2)',
                        borderColor: 'var(--border)',
                        color: 'var(--text-muted)',
                      }
                }
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onToggleMilestonesOnly}
          className="min-h-[38px] px-3.5 py-1 rounded-full text-xs font-semibold border flex items-center gap-1.5 transition-colors cursor-pointer"
          style={
            milestonesOnly
              ? {
                  backgroundColor: 'var(--primary)',
                  borderColor: 'var(--primary)',
                  color: 'var(--primary-fg)',
                }
              : {
                  backgroundColor: 'var(--surface-2)',
                  borderColor: 'var(--border)',
                  color: 'var(--text-muted)',
                }
          }
        >
          <Star className="w-3.5 h-3.5" />
          Key Milestones Only
        </button>
      </div>
    </div>
  );
}
