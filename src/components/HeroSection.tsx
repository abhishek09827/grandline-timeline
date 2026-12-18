import { ArrowRight, CheckCircle2, Compass, MapPin, Play } from 'lucide-react';
import { SAGAS } from '../data/sagas';
import { getBountyRank } from '../data/visualAssets';
import type { Arc, Episode, Saga, WatchOrderMode } from '../types/timeline';
import { getTypeBadgeStyle } from '../utils/timelineHelpers';

interface HeroSectionProps {
  stats: {
    watchedTotal: number;
    totalEpisodes: number;
    watchedRelevant: number;
    totalRelevant: number;
    percentage: number;
    watchedMoviesCount: number;
    currentSaga: Saga;
    currentArc: Arc;
  };
  nextUnwatchedEpisode: Episode | null;
  watchOrderMode: WatchOrderMode;
  onContinueWatching: () => void;
  onMarkNextWatched: () => void;
}

export function HeroSection({
  stats,
  nextUnwatchedEpisode,
  watchOrderMode,
  onContinueWatching,
  onMarkNextWatched,
}: HeroSectionProps) {
  const nextBadge = nextUnwatchedEpisode
    ? getTypeBadgeStyle(nextUnwatchedEpisode.type)
    : null;
  const rank = getBountyRank(stats.watchedTotal);

  const tierSpan = Math.max(1, rank.tierTarget - rank.tierStart);
  const tierDone = Math.max(0, Math.min(tierSpan, stats.watchedTotal - rank.tierStart));
  const tierPct = Math.round((tierDone / tierSpan) * 100);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b"
      style={{
        borderColor: 'var(--border)',
        background:
          'linear-gradient(180deg, rgba(16, 32, 54, 0.45) 0%, rgba(7, 15, 28, 0.95) 100%)',
      }}
    >
      {/* Horizon Waves & Ship Silhouette at Bottom-Right Only (never behind left text) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 240"
        preserveAspectRatio="xMaxYMax slice"
        fill="none"
        className="absolute bottom-0 right-0 w-full lg:w-[62%] h-44 sm:h-52 pointer-events-none select-none opacity-65"
      >
        <g className="animate-wave-drift">
          {/* Far Ocean Swell */}
          <path
            d="M0 135 Q 240 112 480 135 T 960 135 T 1440 135 L 1440 240 L 0 240 Z"
            fill="var(--surface-1)"
            fillOpacity="0.75"
          />
          {/* Ship Silhouette on Right Horizon */}
          <g
            transform="translate(1140, 92)"
            fill="var(--surface-3)"
            stroke="var(--border)"
            strokeWidth="1.2"
          >
            <path d="M-46 18 Q 0 42 46 18 L 36 32 Q 0 44 -36 32 Z" />
            <line x1="0" y1="18" x2="0" y2="-42" stroke="var(--border)" strokeWidth="2" />
            <line x1="-24" y1="20" x2="-24" y2="-22" stroke="var(--border)" strokeWidth="1.5" />
            <path d="M0 -38 Q 24 -20 0 2 Z" fill="var(--surface-2)" />
            <path d="M-24 -20 Q -8 -8 -24 6 Z" fill="var(--surface-2)" />
            <path d="M0 -42 L 15 -37 L 0 -32 Z" fill="var(--gold)" fillOpacity="0.5" stroke="none" />
          </g>
          {/* Mid Ocean Swell */}
          <path
            d="M0 170 Q 320 146 640 170 T 1280 170 T 1440 166 L 1440 240 L 0 240 Z"
            fill="var(--surface-2)"
            fillOpacity="0.65"
          />
        </g>
        {/* Foreground Ocean Swell */}
        <path
          d="M0 206 Q 260 188 520 206 T 1040 206 T 1440 202 L 1440 240 L 0 240 Z"
          fill="var(--bg)"
          fillOpacity="0.92"
        />
      </svg>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-11">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Hero Copy & CTAs (aligned to top edge of Rank Card) */}
          <div className="lg:col-span-7 space-y-5 animate-fade-up">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-medium"
              style={{
                backgroundColor: 'var(--surface-1)',
                borderColor: 'var(--border)',
                color: 'var(--text-muted)',
              }}
            >
              <Compass className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--info)' }} />
              <span>Anime-Only Timeline (Not Manga) · 1,122 Episodes · 11 Sagas</span>
            </div>

            <div className="space-y-2">
              <h1
                className="font-display font-extrabold tracking-wide leading-[0.95]"
                style={{
                  color: 'var(--text)',
                  fontSize: 'clamp(3rem, 5.5vw, 4.5rem)',
                }}
              >
                ONE PIECE
              </h1>
              <p
                className="text-xl sm:text-2xl font-medium tracking-tight"
                style={{ color: '#D6CFC4' }}
              >
                The Grand Line Timeline
              </p>
            </div>

            <p
              className="text-base sm:text-lg max-w-xl leading-relaxed"
              style={{ color: 'var(--text-muted)' }}
            >
              Follow the journey of Monkey D. Luffy and the Straw Hat Pirates, from the East
              Blue to the farthest reaches of the Grand Line.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a href="#sagas" className="btn-primary">
                Explore the Journey
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onContinueWatching}
                className="btn-secondary"
              >
                <Play className="w-4 h-4" style={{ color: 'var(--info)' }} />
                Continue Watching
              </button>
            </div>
          </div>

          {/* Right: Navigator Rank & Voyage Progress Card with Radial Glow Behind */}
          <div className="lg:col-span-5 relative animate-fade-up animate-delay-1">
            {/* Radial Glow behind Rank Card */}
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-3xl pointer-events-none blur-2xl opacity-70"
              style={{
                background:
                  'radial-gradient(circle at 50% 35%, rgba(229, 185, 60, 0.14), rgba(77, 159, 214, 0.12) 55%, transparent 78%)',
              }}
            />

            <div className="surface-card p-5 sm:p-6 space-y-5 relative overflow-hidden">
              {/* Compass Decoration fully behind content */}
              <svg
                aria-hidden="true"
                viewBox="0 0 120 120"
                fill="none"
                className="absolute -right-6 -top-6 w-36 h-36 opacity-[0.07] pointer-events-none z-0"
              >
                <circle cx="60" cy="60" r="52" stroke="var(--text)" strokeWidth="2" strokeDasharray="4 4" />
                <circle cx="60" cy="60" r="38" stroke="var(--text)" strokeWidth="1.2" />
                <polygon points="60,8 68,52 60,60 52,52" fill="var(--text)" />
                <polygon points="60,112 68,68 60,60 52,68" fill="var(--text)" />
                <polygon points="8,60 52,52 60,60 52,68" fill="var(--text)" />
                <polygon points="112,60 68,52 60,60 68,68" fill="var(--text)" />
              </svg>

              {/* Rank Section (No nested bordered box — uses clean dividers & spacing) */}
              <div className="relative z-10 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="text-[11px] font-semibold uppercase tracking-wider"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Navigator Rank
                  </span>
                  <span
                    className="text-[11px] font-medium tabular-nums"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {rank.tierLabel}
                  </span>
                </div>

                <div
                  className="text-base font-bold leading-snug"
                  style={{ color: 'var(--text)' }}
                >
                  {rank.title}
                </div>

                {/* Slim 0/30 Progress Bar under Rank Name */}
                <div className="space-y-1">
                  <div
                    className="h-1.5 w-full rounded-full overflow-hidden"
                    style={{ backgroundColor: 'var(--surface-2)' }}
                  >
                    <div
                      className="h-full rounded-full transition-all duration-500 min-w-[4px]"
                      style={{
                        width: `${Math.max(tierPct, 2)}%`,
                        backgroundColor: 'var(--gold)',
                      }}
                    />
                  </div>
                  <div
                    className="text-[11px]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {rank.nextMilestone}
                  </div>
                </div>

                <div
                  key={rank.bounty}
                  className="text-2xl sm:text-3xl font-extrabold tabular-nums tracking-tight pt-1 animate-count-tick"
                  style={{ color: 'var(--gold)' }}
                >
                  ฿ {rank.bounty}
                </div>
              </div>

              {/* Divider + Overall Voyage Progress */}
              <div
                className="relative z-10 border-t pt-4 space-y-2.5"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Compass className="w-4 h-4" style={{ color: 'var(--info)' }} />
                    <span
                      className="text-xs font-bold tracking-wider uppercase"
                      style={{ color: 'var(--text)' }}
                    >
                      Voyage Progress
                    </span>
                  </div>
                  <span
                    key={stats.percentage}
                    className="text-sm font-bold tabular-nums animate-count-tick"
                    style={{ color: 'var(--text)' }}
                  >
                    {stats.percentage}%
                  </span>
                </div>

                {/* 8px Track with Visible Border, Gold Fill, Ship/Dot Marker & Interactive Saga Tick Tooltips */}
                <div className="relative py-2">
                  <div
                    className="relative h-2 w-full rounded-full border"
                    style={{
                      backgroundColor: 'var(--surface-2)',
                      borderColor: 'var(--border)',
                    }}
                  >
                    <div
                      className="h-full rounded-full transition-all duration-500 min-w-[6px]"
                      style={{
                        width: `${Math.max(stats.percentage, 1)}%`,
                        backgroundColor: 'var(--gold)',
                      }}
                    />

                    {/* Saga Boundary Ticks with Hover/Focus Tooltips */}
                    {SAGAS.slice(1).map((s) => {
                      const pct = Math.round(((s.startEpisode - 1) / stats.totalEpisodes) * 100);
                      return (
                        <button
                          key={s.id}
                          type="button"
                          aria-label={`${s.name} (EP ${s.startEpisode}–${s.endEpisode})`}
                          onClick={() => {
                            document.getElementById('sagas')?.scrollIntoView({ behavior: 'smooth' });
                          }}
                          className="group absolute -top-2 -bottom-2 w-2 -translate-x-1/2 flex items-center justify-center cursor-pointer"
                          style={{ left: `${pct}%` }}
                        >
                          <span
                            className="w-px h-2 transition-all group-hover:h-3 group-focus-visible:h-3"
                            style={{ backgroundColor: 'var(--text-muted)' }}
                          />
                          <span
                            role="tooltip"
                            className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity absolute bottom-full mb-1.5 px-2 py-1 rounded text-[10px] font-semibold whitespace-nowrap border shadow-lg z-30"
                            style={{
                              backgroundColor: 'var(--surface-3)',
                              borderColor: 'var(--border)',
                              color: 'var(--text)',
                            }}
                          >
                            {s.name}
                          </span>
                        </button>
                      );
                    })}

                    {/* Current Position Ship / Dot Marker */}
                    <div
                      aria-hidden="true"
                      className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full border-2 shadow-sm transition-all duration-500 pointer-events-none"
                      style={{
                        left: `${Math.max(stats.percentage, 1.5)}%`,
                        backgroundColor: 'var(--gold)',
                        borderColor: 'var(--bg)',
                      }}
                    />
                  </div>
                </div>

                <div
                  className="flex flex-wrap items-center justify-between gap-2 text-xs tabular-nums"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <span>
                    <strong style={{ color: 'var(--text)' }}>{stats.watchedRelevant}</strong> /{' '}
                    {stats.totalRelevant}{' '}
                    {watchOrderMode === 'canon-only' || watchOrderMode === 'canon-plus-movies'
                      ? 'canon episodes'
                      : 'episodes'}
                  </span>
                  <span>
                    <strong style={{ color: 'var(--text)' }}>{stats.watchedMoviesCount}</strong>{' '}
                    films/specials
                  </span>
                </div>
              </div>

              {/* Divider + Next Episode Surface Block */}
              <div
                className="relative z-10 border-t pt-4 space-y-3"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="flex items-center justify-between text-xs gap-2">
                  <span
                    className="uppercase tracking-wider font-semibold"
                    style={{ color: 'var(--info-text)' }}
                  >
                    {nextUnwatchedEpisode ? 'Next Unwatched Episode' : 'Journey Complete'}
                  </span>
                  <span
                    className="flex items-center gap-1 truncate"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <MapPin className="w-3 h-3 shrink-0" style={{ color: 'var(--info)' }} />
                    {stats.currentSaga.name}
                  </span>
                </div>

                {nextUnwatchedEpisode ? (
                  <div className="surface-nested p-3.5 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="text-sm font-bold tabular-nums"
                        style={{ color: 'var(--text)' }}
                      >
                        EP {nextUnwatchedEpisode.number}
                      </span>
                      {nextBadge && (
                        <span
                          className="px-2 py-0.5 rounded-full text-[11px] font-semibold border"
                          style={{
                            backgroundColor: nextBadge.bgColor,
                            color: nextBadge.textColor,
                            borderColor: nextBadge.borderColor,
                          }}
                        >
                          {nextBadge.label}
                        </span>
                      )}
                    </div>
                    <div
                      className="text-sm font-semibold line-clamp-2"
                      style={{ color: 'var(--text)' }}
                    >
                      {nextUnwatchedEpisode.title}
                    </div>
                    <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      Arc:{' '}
                      <span className="font-medium" style={{ color: 'var(--text)' }}>
                        {stats.currentArc.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={onMarkNextWatched}
                        className="flex-1 min-h-[44px] px-3 py-2 rounded-lg border text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors hover:bg-[var(--success)] hover:text-[var(--gold-fg)] active:scale-[0.98] cursor-pointer"
                        style={{
                          backgroundColor: 'var(--success-soft)',
                          borderColor: 'var(--success)',
                          color: 'var(--success-text)',
                        }}
                      >
                        <CheckCircle2 className="w-4 h-4 animate-check-pop" />
                        Mark Watched
                      </button>
                      <button
                        type="button"
                        onClick={onContinueWatching}
                        className="btn-ghost"
                      >
                        Open Details
                      </button>
                    </div>
                  </div>
                ) : (
                  <div
                    className="rounded-lg border p-4 text-center space-y-1"
                    style={{
                      backgroundColor: 'var(--success-soft)',
                      borderColor: 'var(--success)',
                    }}
                  >
                    <div
                      className="text-sm font-bold"
                      style={{ color: 'var(--success-text)' }}
                    >
                      All Caught Up to Egghead Island!
                    </div>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      You have charted every episode in the GrandLine Timeline.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
