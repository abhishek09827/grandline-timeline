import { ArrowRight, Award, CheckCircle2, Compass, MapPin, Play, Sparkles } from 'lucide-react';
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
    <section id="top" className="relative overflow-hidden border-b border-ocean-border/70 nautical-grid">
      {/* Subtle ocean caustics & wave backdrop */}
      <img
        src="assets/images/3d-textures/ocean-caustics-map.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-[0.07] mix-blend-screen pointer-events-none"
      />
      <img
        src="assets/vectors/ui-and-3d-effects/ocean-wave-parallax-layers.svg"
        alt=""
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 w-full opacity-20 pointer-events-none"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Hero Copy & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ocean-panel/90 border border-gold/40 text-xs font-medium text-parchment">
              <Sparkles className="w-3.5 h-3.5 text-gold-bright" />
              <span>Anime-Only Timeline (Not Manga) · 1,122 Episodes · 11 Sagas</span>
            </div>

            <div className="space-y-2">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-wide text-parchment">
                ONE PIECE
              </h1>
              <p className="font-display text-xl sm:text-2xl text-gold-bright tracking-wide">
                The Grand Line Timeline
              </p>
            </div>

            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              Follow the journey of Monkey D. Luffy and the Straw Hat Pirates, from the East
              Blue to the farthest reaches of the Grand Line.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#sagas"
                className="px-5 py-3 rounded-lg bg-gold hover:bg-gold-bright text-ocean-deep font-semibold text-sm transition-all flex items-center gap-2 shadow-lg gold-glow"
              >
                Explore the Journey
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onContinueWatching}
                className="px-5 py-3 rounded-lg bg-ocean-panel hover:bg-ocean-border border border-ocean-sky/40 text-parchment font-semibold text-sm transition-all flex items-center gap-2 cursor-pointer"
              >
                <Play className="w-4 h-4 text-ocean-sky" />
                Continue Watching
              </button>

              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-ocean-panel/75 border border-ocean-border">
                <img
                  src="assets/drive/jolly-rogers/straw-hat-pirates.png"
                  alt="Straw Hat Pirates Jolly Roger"
                  className="w-7 h-7 object-contain"
                />
                <img
                  src="assets/drive/characters/luffy.png"
                  alt="Monkey D. Luffy"
                  className="w-7 h-7 object-contain"
                />
                <span className="text-xs text-parchment font-medium">Set Sail!</span>
              </div>
            </div>
          </div>

          {/* Right: Log Pose Progress & Continue Watching Card */}
          <div className="lg:col-span-5">
            <div className="rounded-xl bg-ocean-panel/90 border border-ocean-border p-5 sm:p-6 shadow-2xl space-y-5 relative overflow-hidden">
              {/* Decorative Compass Watermark */}
              <img
                src="assets/vectors/ui-and-3d-effects/compass-rose-gold.svg"
                alt=""
                aria-hidden="true"
                className="absolute -right-8 -top-8 w-36 h-36 opacity-15 pointer-events-none animate-float-gentle"
              />

              {/* Playful Pirate Bounty Rank Badge */}
              <div className="rounded-lg bg-ocean-deep/80 border border-gold/40 px-3.5 py-2.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <Award className="w-4 h-4 text-gold-bright shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase tracking-wider text-slate-400">
                      Navigator Rank
                    </div>
                    <div className="font-display text-xs sm:text-sm font-bold text-parchment truncate">
                      {rank.title}
                    </div>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-xs font-bold text-gold-bright">
                    ฿ {rank.bounty}
                  </div>
                  <div className="text-[10px] text-ocean-sky">{rank.nextMilestone}</div>
                </div>
              </div>

              {/* Overall Progress */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Compass className="w-4 h-4 text-gold-bright" />
                    <span className="font-display text-sm font-bold tracking-wider uppercase text-parchment">
                      Voyage Progress
                    </span>
                  </div>
                  <span className="text-sm font-bold text-gold-bright">
                    {stats.percentage}%
                  </span>
                </div>

                <div className="h-2.5 w-full rounded-full bg-ocean-deep border border-ocean-border overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-ocean-primary via-ocean-sky to-gold-bright transition-all duration-500"
                    style={{ width: `${stats.percentage}%` }}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                  <span>
                    <strong className="text-slate-200">{stats.watchedRelevant}</strong> /{' '}
                    {stats.totalRelevant}{' '}
                    {watchOrderMode === 'canon-only' || watchOrderMode === 'canon-plus-movies'
                      ? 'canon episodes'
                      : 'episodes'}
                  </span>
                  <span>
                    <strong className="text-slate-200">{stats.watchedMoviesCount}</strong> films/specials
                  </span>
                </div>
              </div>

              <div className="border-t border-ocean-border/80 pt-4 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="uppercase tracking-wider text-ocean-sky font-semibold">
                    {nextUnwatchedEpisode ? 'Next Unwatched Episode' : 'Journey Complete'}
                  </span>
                  <span className="text-slate-400 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-gold" />
                    {stats.currentSaga.name}
                  </span>
                </div>

                {nextUnwatchedEpisode ? (
                  <div className="rounded-lg bg-ocean-navy/90 border border-ocean-border p-3.5 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-bold text-gold-bright">
                        EP {nextUnwatchedEpisode.number}
                      </span>
                      {nextBadge && (
                        <span
                          className={`px-2 py-0.5 rounded text-[11px] font-medium border ${nextBadge.bgClass} ${nextBadge.textClass} ${nextBadge.borderClass}`}
                        >
                          {nextBadge.label}
                        </span>
                      )}
                    </div>
                    <div className="text-sm font-medium text-parchment line-clamp-2">
                      {nextUnwatchedEpisode.title}
                    </div>
                    <div className="text-xs text-slate-400">
                      Arc: <span className="text-slate-200">{stats.currentArc.name}</span>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={onMarkNextWatched}
                        className="flex-1 px-3 py-2 rounded-md bg-canon/25 hover:bg-canon/40 border border-canon/60 text-emerald-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Mark Watched
                      </button>
                      <button
                        type="button"
                        onClick={onContinueWatching}
                        className="px-3 py-2 rounded-md bg-ocean-panel hover:bg-ocean-border border border-ocean-border text-slate-200 text-xs font-medium transition-colors cursor-pointer"
                      >
                        Open Details
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-lg bg-canon/15 border border-canon/40 p-4 text-center space-y-1">
                    <div className="font-display text-sm font-bold text-emerald-300">
                      All Caught Up to Egghead Island!
                    </div>
                    <p className="text-xs text-slate-300">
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
