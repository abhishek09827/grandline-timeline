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

const WATCH_ORDER_OPTIONS: { value: WatchOrderMode; label: string; hint: string }[] = [
  {
    value: 'chronological',
    label: 'Chronological (Full)',
    hint: 'All episodes + inline movie placements',
  },
  {
    value: 'canon-only',
    label: 'Canon Only (No Filler)',
    hint: 'Skips filler and recap episodes',
  },
  {
    value: 'canon-plus-movies',
    label: 'Canon + Movies',
    hint: 'Canon episodes with theatrical films',
  },
  {
    value: 'release',
    label: 'Broadcast Order',
    hint: 'Standard TV episode order',
  },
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
    <div className="rounded-xl bg-ocean-panel/90 border border-ocean-border p-4 sm:p-5 space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-center">
        {/* Search Input */}
        <div className="lg:col-span-5 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search episodes, arcs, characters, locations, movies..."
            className="w-full pl-10 pr-9 py-2.5 rounded-lg bg-ocean-deep border border-ocean-border focus:border-gold/70 focus:outline-none text-sm text-parchment placeholder:text-slate-500"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-parchment cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Watch Order Mode */}
        <div className="lg:col-span-4 flex items-center gap-2">
          <label htmlFor="watch-order-select" className="text-xs font-medium text-slate-400 shrink-0">
            Watch Order:
          </label>
          <select
            id="watch-order-select"
            value={watchOrderMode}
            onChange={(e) => onWatchOrderChange(e.target.value as WatchOrderMode)}
            className="w-full px-3 py-2.5 rounded-lg bg-ocean-deep border border-ocean-border focus:border-gold/70 focus:outline-none text-xs sm:text-sm text-parchment cursor-pointer"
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
            className="w-full px-3 py-2.5 rounded-lg bg-ocean-deep border border-ocean-border focus:border-ocean-sky/70 focus:outline-none text-xs sm:text-sm text-parchment placeholder:text-slate-500"
          />
          <button
            type="submit"
            className="px-3.5 py-2.5 rounded-lg bg-ocean-navy hover:bg-ocean-border border border-ocean-border text-xs font-semibold text-ocean-sky shrink-0 transition-colors cursor-pointer"
          >
            Go
          </button>
        </form>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-ocean-border/60">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-400 flex items-center gap-1 mr-1">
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
                className={`px-3 py-1 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                  active
                    ? 'bg-gold/20 border-gold text-gold-bright'
                    : 'bg-ocean-deep border-ocean-border text-slate-300 hover:border-ocean-sky/50'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onToggleMilestonesOnly}
          className={`px-3 py-1 rounded-full text-xs font-medium border flex items-center gap-1.5 transition-all cursor-pointer ${
            milestonesOnly
              ? 'bg-gold text-ocean-deep border-gold font-semibold'
              : 'bg-ocean-deep border-ocean-border text-slate-300 hover:border-gold/50'
          }`}
        >
          <Star className="w-3.5 h-3.5" />
          Key Milestones Only
        </button>
      </div>
    </div>
  );
}
