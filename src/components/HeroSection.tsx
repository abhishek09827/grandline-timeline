import { ArrowRight, CheckCircle2, Compass, MapPin, Play } from 'lucide-react';
import { lazy, Suspense } from 'react';
import { SAGAS } from '../data/sagas';
import { getBountyRank } from '../data/visualAssets';
import type { Arc, Episode, Saga, WatchOrderMode } from '../types/timeline';
import { getTypeBadgeStyle } from '../utils/timelineHelpers';
import { StaticLogPose } from './StaticLogPose';

const LogPose3D = lazy(() => import('./LogPose3D'));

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
      {/* Subtle Layered Ocean Horizon + Pirate Ship Silhouette (Decorative) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 460"
        preserveAspectRatio="xMidYMax slice"
        fill="none"
        className="absolute inset-0 w-full h-full pointer-events-none select-none opacity-45"
      >
        {/* Faint Horizon Glow */}
        <circle cx="320" cy="310" r="140" fill="var(--info)" fillOpacity="0.06" />
        {/* Far Ocean Swell */}
        <path
          d="M0 340 Q 240 315 480 340 T 960 340 T 1440 340 L 1440 460 L 0 460 Z"
          fill="var(--surface-1)"
          fillOpacity="0.7"
        />
        {/* Ship Silhouette on Left-Center Horizon */}
        <g transform="translate(480, 292)" fill="var(--surface-3)" stroke="var(--border)" strokeWidth="1.2">
          <path d="M-46 18 Q 0 42 46 18 L 36 32 Q 0 44 -36 32 Z" />
          <line x1="0" y1="18" x2="0" y2="-42" stroke="var(--border)" strokeWidth="2" />
          <line x1="-24" y1="20" x2="-24" y2="-22" stroke="var(--border)" strokeWidth="1.5" />
          <path d="M0 -38 Q 24 -20 0 2 Z" fill="var(--surface-2)" />
          <path d="M-24 -20 Q -8 -8 -24 6 Z" fill="var(--surface-2)" />
          <path d="M0 -42 L 15 -37 L 0 -32 Z" fill="var(--gold)" fillOpacity="0.45" stroke="none" />
        </g>
        {/* Mid Ocean Swell */}
        <path
          d="M0 375 Q 320 352 640 375 T 1280 375 T 1440 370 L 1440 460 L 0 460 Z"
          fill="var(--surface-2)"
          fillOpacity="0.55"
        />
        {/* Foreground Ocean Swell */}
        <path
          d="M0 412 Q 260 394 520 412 T 1040 412 T 1440 408 L 1440 460 L 0 460 Z"
          fill="var(--bg)"
          fillOpacity="0.85"
        />
      </svg>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Hero Copy & CTAs */}
          <div className="lg:col-span-7 space-y-6 animate-fade-up">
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

            <div className="flex items-center gap-4 sm:gap-5">
              <Suspense fallback={<StaticLogPose />}>
                <LogPose3D />
              </Suspense>
              <div className="space-y-2">
                <h1
                  className="font-display font-extrabold tracking-wide leading-none"
                  style={{
                    color: 'var(--text)',
                    fontSize: 'clamp(2.5rem, 4.5vw, 3.75rem)',
                  }}
                >
                  ONE PIECE
                </h1>
                <p
                  className="text-xl sm:text-2xl font-semibold tracking-tight"
                  style={{ color: 'var(--info-text)' }}
                >
                  The Grand Line Timeline
                </p>
              </div>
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

          {/* Right: Navigator Rank & Voyage Progress Card */}
          <div className="lg:col-span-5 animate-fade-up animate-delay-1">
            <div className="surface-card p-6 space-y-6 relative overflow-hidden">
              {/* Compass Decoration fully behind card content */}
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

              {/* Stacked Navigator Rank & Bounty Card */}
              <div className="relative z-10 surface-nested p-4 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="text-[11px] font-semibold uppercase tracking-wider"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Navigator Rank
                  </span>
                  <span className="text-[11px] font-medium" style={{ color: 'var(--info-text)' }}>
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
                  key={rank.bounty}
                  className="text-2xl sm:text-3xl font-extrabold tabular-nums tracking-tight pt-0.5 animate-count-tick"
                  style={{ color: 'var(--gold)' }}
                >
                  ฿ {rank.bounty}
                </div>
              </div>

              {/* Overall Progress */}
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
                    key={stats.percentage}
                    className="text-sm font-bold tabular-nums animate-count-tick"
                    style={{ color: 'var(--text)' }}
                  >
                    {stats.percentage}%
                  </span>
                </div>

                {/* Progress Track visible at 0% + Saga Tick Marks */}
                <div
                  className="relative h-2.5 w-full rounded-full border overflow-hidden"
                  style={{
                    backgroundColor: 'var(--surface-2)',
                    borderColor: 'var(--border)',
                  }}
                >
                  <div
                    className="h-full rounded-full transition-all duration-500 min-w-[8px]"
                    style={{
                      width: `${Math.max(stats.percentage, 1)}%`,
                      backgroundColor: 'var(--gold)',
                    }}
                  />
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

              {/* Next Unwatched Episode */}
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
                        className="flex-1 min-h-[44px] px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-opacity hover:opacity-90 active:scale-[0.98] cursor-pointer"
                        style={{
                          backgroundColor: 'var(--success)',
                          color: 'var(--gold-fg)',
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
