import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Pause,
  Play,
  RotateCw,
  Sparkles,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { STORY_BUILDUP_STAGES } from '../data/crewsData';

interface StoryBuildupProps {
  onSelectSaga: (sagaId: string) => void;
}

export function StoryBuildup({ onSelectSaga }: StoryBuildupProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [replayNonce, setReplayNonce] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STORY_BUILDUP_STAGES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const stage = STORY_BUILDUP_STAGES[activeIndex];
  const progressPct = Math.round(
    ((activeIndex + 1) / STORY_BUILDUP_STAGES.length) * 100
  );

  return (
    <section
      id="story-buildup"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-4 space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold-bright">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Animated Voyage Chronicle</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-parchment">
            Story Buildup: East Blue to Egghead
          </h2>
          <p className="text-sm text-slate-300">
            Watch how Monkey D. Luffy’s journey escalates across all 11 sagas up to the latest
            anime episodes.{' '}
            <span className="text-ocean-sky font-medium">
              (Story &amp; characters are as per the Anime, not the Manga.)
            </span>
          </p>
        </div>

        {/* Playback Controls */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setActiveIndex(
                (prev) =>
                  (prev - 1 + STORY_BUILDUP_STAGES.length) %
                  STORY_BUILDUP_STAGES.length
              );
            }}
            aria-label="Previous story stage"
            className="p-2 rounded-lg bg-ocean-panel border border-ocean-border hover:border-ocean-sky text-slate-200 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="px-3.5 py-2 rounded-lg bg-gold hover:bg-gold-bright text-ocean-deep font-semibold text-xs flex items-center gap-1.5 shadow cursor-pointer transition-colors"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                Pause
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                Play Voyage
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setReplayNonce((n) => n + 1)}
            className="px-3 py-2 rounded-lg bg-ocean-panel border border-ocean-border hover:border-gold text-xs font-medium text-parchment flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <RotateCw className="w-3.5 h-3.5 text-gold-bright" />
            Replay Clash
          </button>

          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setActiveIndex(
                (prev) => (prev + 1) % STORY_BUILDUP_STAGES.length
              );
            }}
            aria-label="Next story stage"
            className="p-2 rounded-lg bg-ocean-panel border border-ocean-border hover:border-ocean-sky text-slate-200 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Animated Stage Theater */}
      <div className="relative rounded-2xl border border-ocean-border bg-ocean-panel/90 overflow-hidden shadow-2xl">
        {/* Crossfading Arc Artwork Backdrop */}
        <img
          key={stage.artwork + stage.id}
          src={stage.artwork}
          alt={stage.title}
          className="absolute inset-0 w-full h-full object-cover opacity-25 transition-opacity duration-700 pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ocean-deep/95 via-ocean-navy/85 to-ocean-deep/90 pointer-events-none" />

        <div
          key={`${stage.id}-${replayNonce}`}
          className="relative p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center animate-stage-in"
        >
          {/* Left: Story Info */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <img
                src={stage.jollyRoger}
                alt=""
                className="w-8 h-8 object-contain rounded bg-ocean-deep/80 p-1 border border-ocean-border"
              />
              <span className="px-2.5 py-1 rounded-full bg-ocean-deep/90 border border-ocean-sky/50 text-xs font-semibold text-ocean-sky">
                Stage {stage.step} / {STORY_BUILDUP_STAGES.length} · {stage.eraLabel}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-gold/20 border border-gold/60 text-xs font-bold text-gold-bright animate-stamp-slam">
                Bounty: {stage.luffyBounty}
              </span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-parchment">
              {stage.title}
            </h3>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
              {stage.summary}
            </p>

            <div className="rounded-lg bg-ocean-deep/80 border border-gold/30 px-3.5 py-2.5 text-xs text-parchment flex flex-wrap items-center justify-between gap-2">
              <span>
                <strong className="text-gold-bright">Key Buildup:</strong>{' '}
                {stage.milestoneBeat}
              </span>
              <button
                type="button"
                onClick={() => {
                  onSelectSaga(stage.sagaId);
                  document
                    .getElementById('timeline')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-ocean-sky hover:text-gold-bright font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5" />
                Explore Saga
              </button>
            </div>
          </div>

          {/* Right: Animated Anime-Style Character Clash */}
          <div className="lg:col-span-5 flex items-end justify-center gap-3 sm:gap-5 min-h-[220px] sm:min-h-[250px] relative overflow-hidden rounded-xl px-2">
            {/* Horizontal Anime Speed Lines on Stage Entry */}
            <div
              className="absolute inset-0 pointer-events-none animate-speed-sweep"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(0deg, transparent, transparent 14px, rgba(255, 209, 92, 0.14) 14px, rgba(255, 209, 92, 0.14) 16px)',
              }}
            />

            <div className="relative flex flex-col items-center gap-1.5 z-10">
              <img
                src={stage.leadCharacter}
                alt={stage.leadName}
                className="h-44 sm:h-52 w-36 sm:w-40 object-contain object-bottom drop-shadow-[0_12px_22px_rgba(0,0,0,0.7)] animate-anime-left"
              />
              <span className="px-2.5 py-0.5 rounded-full bg-ocean-deep/90 border border-ocean-sky/50 text-[11px] font-semibold text-parchment">
                {stage.leadName}
              </span>
            </div>

            {/* Clash Impact Emblem + Expanding Shockwave */}
            <div className="relative z-10 pb-16 flex flex-col items-center justify-center">
              <div className="absolute w-12 h-12 rounded-full border-2 border-gold-bright/80 animate-shockwave pointer-events-none" />
              <div className="animate-clash-spark">
                <span className="font-display text-sm sm:text-base font-extrabold text-gold-bright drop-shadow-[0_0_10px_rgba(255,209,92,0.85)]">
                  VS
                </span>
              </div>
            </div>

            <div className="relative flex flex-col items-center gap-1.5 z-10">
              <img
                src={stage.rivalCharacter}
                alt={stage.rivalName}
                className="h-44 sm:h-52 w-36 sm:w-40 object-contain object-bottom drop-shadow-[0_12px_22px_rgba(0,0,0,0.7)] animate-anime-right"
              />
              <span className="px-2.5 py-0.5 rounded-full bg-ocean-deep/90 border border-gold/50 text-[11px] font-semibold text-gold-bright">
                {stage.rivalName}
              </span>
            </div>
          </div>
        </div>

        {/* Interactive Voyage Scrubber */}
        <div className="relative border-t border-ocean-border bg-ocean-deep/90 px-4 sm:px-6 py-3.5 space-y-2.5">
          <div className="relative h-2 w-full rounded-full bg-ocean-navy">
            <div
              className="h-full rounded-full bg-gradient-to-r from-ocean-sky via-gold to-gold-bright transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
            <div
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-ocean-deep border-2 border-gold-bright flex items-center justify-center shadow-lg transition-all duration-500"
              style={{ left: `${progressPct}%` }}
            >
              <Compass className="w-3 h-3 text-gold-bright" />
            </div>
          </div>

          <div className="flex items-center justify-between gap-1.5 overflow-x-auto pb-1">
            {STORY_BUILDUP_STAGES.map((s, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setActiveIndex(idx);
                  }}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold whitespace-nowrap border transition-all cursor-pointer ${
                    active
                      ? 'bg-gold text-ocean-deep border-gold'
                      : idx < activeIndex
                        ? 'bg-ocean-panel border-ocean-sky/40 text-ocean-sky'
                        : 'bg-ocean-navy border-ocean-border text-slate-400 hover:text-parchment'
                  }`}
                >
                  {s.step}. {s.eraLabel.split(' · ')[0]}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
