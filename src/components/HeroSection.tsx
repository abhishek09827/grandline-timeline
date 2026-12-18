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

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b"
      style={{ borderColor: 'var(--border)' }}
    >
      {/* Decorative Treasure Map SVG Backdrop (Dotted Route, X Mark, Compass Rose, Pirate Ship) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 520"
        fill="none"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none opacity-[0.14] dark:opacity-[0.12]"
      >
        {/* Subtle latitude / longitude chart lines */}
        <line x1="0" y1="140" x2="1200" y2="140" stroke="var(--border)" strokeWidth="1" strokeDasharray="6 6" />
        <line x1="0" y1="380" x2="1200" y2="380" stroke="var(--border)" strokeWidth="1" strokeDasharray="6 6" />
        <line x1="260" y1="0" x2="260" y2="520" stroke="var(--border)" strokeWidth="1" strokeDasharray="6 6" />
        <line x1="620" y1="0" x2="620" y2="520" stroke="var(--border)" strokeWidth="1" strokeDasharray="6 6" />

        {/* Dotted Treasure Route curving across the left/center */}
        <path
          d="M 40 430 Q 170 360 220 260 T 390 175 T 550 95"
          stroke="var(--text-muted)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="6 10"
        />
        <path
          d="M 110 470 Q 250 435 330 355 T 515 290"
          stroke="var(--info)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="4 9"
        />

        {/* Treasure X Mark */}
        <g transform="translate(545, 78)">
          <line x1="-14" y1="-14" x2="14" y2="14" stroke="var(--primary)" strokeWidth="5" strokeLinecap="round" />
          <line x1="14" y1="-14" x2="-14" y2="14" stroke="var(--primary)" strokeWidth="5" strokeLinecap="round" />
        </g>

        {/* Faint Compass Rose on left */}
        <g transform="translate(110, 120)">
          <circle cx="0" cy="0" r="54" stroke="var(--text-muted)" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="0" cy="0" r="36" stroke="var(--text-muted)" strokeWidth="1" />
          <polygon points="0,-52 7,-10 0,0 -7,-10" fill="var(--text-muted)" />
          <polygon points="0,52 7,10 0,0 -7,10" fill="var(--text-muted)" />
          <polygon points="-52,0 -10,-7 0,0 -10,7" fill="var(--text-muted)" />
          <polygon points="52,0 10,-7 0,0 10,7" fill="var(--text-muted)" />
        </g>

        {/* Straw Hat Pirate Ship Silhouette */}
        <g transform="translate(415, 375)" stroke="var(--text-muted)" strokeWidth="2" fill="none">
          <path d="M-55 15 Q0 45 55 15 L42 35 Q0 48 -42 35 Z" fill="var(--border)" fillOpacity="0.35" />
          <line x1="0" y1="18" x2="0" y2="-45" strokeWidth="2.5" />
          <path d="M0 -40 Q28 -20 0 2 Z" fill="var(--border)" fillOpacity="0.3" />
          <path d="M-2 -34 Q-22 -18 -2 0 Z" fill="var(--border)" fillOpacity="0.2" />
          {/* Flag */}
          <path d="M0 -45 L18 -40 L0 -34 Z" fill="var(--primary)" fillOpacity="0.6" stroke="none" />
        </g>
      </svg>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Hero Copy & CTAs */}
          <div className="lg:col-span-7 space-y-5">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-medium"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border)',
                color: 'var(--text-muted)',
              }}
            >
              <Compass className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--info)' }} />
              <span>Anime-Only Timeline (Not Manga) · 1,122 Episodes · 11 Sagas</span>
            </div>

            <div className="space-y-1.5">
              <h1
                className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight uppercase"
                style={{ color: 'var(--text)' }}
              >
                ONE PIECE
              </h1>
              <p
                className="font-heading text-xl sm:text-2xl font-semibold"
                style={{ color: 'var(--info)' }}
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
              <a
                href="#sagas"
                className="min-h-[44px] px-5 py-2.5 rounded-lg font-semibold text-sm transition-colors flex items-center gap-2 shadow-sm"
                style={{
                  backgroundColor: 'var(--primary)',
                  color: 'var(--primary-fg)',
                }}
              >
                Explore the Journey
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onContinueWatching}
                className="min-h-[44px] px-5 py-2.5 rounded-lg border font-semibold text-sm transition-colors flex items-center gap-2 cursor-pointer hover:bg-[var(--info-soft)]"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--info)',
                  color: 'var(--info)',
                }}
              >
                <Play className="w-4 h-4" />
                Continue Watching
              </button>
            </div>
          </div>

          {/* Right: Navigator Rank / Voyage Progress Card */}
          <div className="lg:col-span-5">
            <div className="map-card p-5 sm:p-6 space-y-5 relative overflow-hidden">
              {/* Compass Decoration fully behind card content */}
              <svg
                aria-hidden="true"
                viewBox="0 0 120 120"
                fill="none"
                className="absolute -right-6 -top-6 w-36 h-36 opacity-[0.08] pointer-events-none z-0"
              >
                <circle cx="60" cy="60" r="52" stroke="var(--text)" strokeWidth="2" strokeDasharray="4 4" />
                <circle cx="60" cy="60" r="38" stroke="var(--text)" strokeWidth="1.2" />
                <polygon points="60,8 68,52 60,60 52,52" fill="var(--text)" />
                <polygon points="60,112 68,68 60,60 52,68" fill="var(--text)" />
                <polygon points="8,60 52,52 60,60 52,68" fill="var(--text)" />
                <polygon points="112,60 68,52 60,60 68,68" fill="var(--text)" />
              </svg>

              {/* Stacked Navigator Rank & Bounty Card */}
              <div className="relative z-10 map-card-nested p-4 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="text-[11px] font-semibold uppercase tracking-wider"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Navigator Rank
                  </span>
                  <span className="text-[11px] font-medium" style={{ color: 'var(--info)' }}>
                    {rank.nextMilestone}
                  </span>
                </div>
                <div
                  className="text-base font-bold leading-snug"
                  style={{ color: 'var(--text)' }}
                >
                  {rank.title}
                </div>
                <div
                  className="text-2xl sm:text-3xl font-extrabold tabular-nums tracking-tight pt-0.5"
                  style={{ color: 'var(--gold)' }}
                >
                  ฿ {rank.bounty}
                </div>
              </div>

              {/* Overall Voyage Route Progress */}
              <div className="relative z-10 space-y-2.5">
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
                    className="text-sm font-bold tabular-nums"
                    style={{ color: 'var(--text)' }}
                  >
                    {stats.percentage}%
                  </span>
                </div>

                {/* Route Bar with Saga Boundary Ticks + Ship Marker */}
                <div className="relative py-2">
                  <div
                    className="relative h-2.5 w-full rounded-full border overflow-visible"
                    style={{
                      backgroundColor: 'var(--surface-2)',
                      borderColor: 'var(--border)',
                    }}
                  >
                    {/* Filled Route Portion with minimum visible nub at 0% */}
                    <div
                      className="h-full rounded-full transition-all duration-500 min-w-[8px]"
                      style={{
                        width: `${Math.max(stats.percentage, 1)}%`,
                        backgroundColor: 'var(--primary)',
                      }}
                    />

                    {/* Small Tick Marks at Saga Boundaries */}
                    {SAGAS.slice(1).map((s) => {
                      const pct = Math.round(((s.startEpisode - 1) / stats.totalEpisodes) * 100);
                      return (
                        <span
                          key={s.id}
                          aria-hidden="true"
                          className="absolute top-0 bottom-0 w-px"
                          style={{
                            left: `${pct}%`,
                            backgroundColor: 'var(--border)',
                          }}
                        />
                      );
                    })}

                    {/* Ship Marker at Current Position */}
                    <div
                      aria-hidden="true"
                      className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 rounded-full border flex items-center justify-center shadow-sm transition-all duration-500"
                      style={{
                        left: `${Math.max(stats.percentage, 2)}%`,
                        backgroundColor: 'var(--surface)',
                        borderColor: 'var(--primary)',
                      }}
                    >
                      <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M4 15 Q12 20 20 15 L17 19 Q12 21 7 19 Z"
                          fill="var(--text)"
                        />
                        <path d="M12 4 L12 15 M12 5 L18 11 L12 12" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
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

              {/* Next Unwatched Episode Card */}
              <div
                className="relative z-10 border-t pt-4 space-y-3"
                style={{ borderColor: 'var(--border)' }}
              >
                <div className="flex items-center justify-between text-xs gap-2">
                  <span
                    className="uppercase tracking-wider font-semibold"
                    style={{ color: 'var(--info)' }}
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
                  <div className="map-card-nested p-3.5 space-y-2.5">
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
                        className="flex-1 min-h-[44px] px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-opacity hover:opacity-90 cursor-pointer"
                        style={{
                          backgroundColor: 'var(--success)',
                          color: 'var(--primary-fg)',
                        }}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Mark Watched
                      </button>
                      <button
                        type="button"
                        onClick={onContinueWatching}
                        className="min-h-[44px] px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer hover:bg-[var(--surface)]"
                        style={{
                          color: 'var(--text)',
                        }}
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
