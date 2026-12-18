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
  const [isPlaying, setIsPlaying] = useState(() => {
    if (typeof window !== 'undefined') {
      return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return true;
  });
  const [replayNonce, setReplayNonce] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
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
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6 animate-fade-up animate-delay-2"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <div
            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider"
            style={{ color: 'var(--info-text)' }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Animated Voyage Chronicle</span>
          </div>
          <h2
            className="text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ color: 'var(--text)' }}
          >
            Story Buildup: East Blue to Egghead
          </h2>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            Watch how Monkey D. Luffy’s journey escalates across all 11 sagas up to the latest
            anime episodes.{' '}
            <span className="font-medium" style={{ color: 'var(--info-text)' }}>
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
            className="btn-icon"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="btn-primary text-xs"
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
            className="btn-secondary text-xs"
          >
            <RotateCw className="w-3.5 h-3.5" style={{ color: 'var(--info)' }} />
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
            className="btn-icon"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Animated Stage Theater */}
      <div className="relative surface-card overflow-hidden">
        <img
          key={stage.artwork + stage.id}
          src={stage.artwork}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-20 transition-opacity duration-700 pointer-events-none"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, rgba(7, 15, 28, 0.94) 0%, rgba(13, 27, 46, 0.86) 55%, rgba(7, 15, 28, 0.92) 100%)',
          }}
        />

        <div
          key={`${stage.id}-${replayNonce}`}
          className="relative p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center animate-stage-in"
        >
          {/* Left: Story Info */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <img
                src={stage.jollyRoger}
                alt=""
                className="w-8 h-8 object-contain rounded p-1 border"
                style={{
                  backgroundColor: 'var(--surface-2)',
                  borderColor: 'var(--border)',
                }}
              />
              <span
                className="px-2.5 py-1 rounded-full border text-xs font-semibold tabular-nums"
                style={{
                  backgroundColor: 'var(--info-soft)',
                  borderColor: 'var(--info)',
                  color: 'var(--info-text)',
                }}
              >
                Stage {stage.step} / {STORY_BUILDUP_STAGES.length} · {stage.eraLabel}
              </span>
              <span
                className="px-2.5 py-1 rounded-full border text-xs font-bold tabular-nums animate-stamp-slam"
                style={{
                  backgroundColor: 'var(--gold-soft)',
                  borderColor: 'var(--gold)',
                  color: 'var(--gold)',
                }}
              >
                Bounty: {stage.luffyBounty}
              </span>
            </div>

            <h3
              className="text-2xl sm:text-3xl font-bold tracking-tight"
              style={{ color: 'var(--text)' }}
            >
              {stage.title}
            </h3>

            <p
              className="text-sm sm:text-base leading-relaxed max-w-2xl"
              style={{ color: 'var(--text-muted)' }}
            >
              {stage.summary}
            </p>

            <div className="surface-nested px-4 py-3 text-xs flex flex-wrap items-center justify-between gap-2">
              <span style={{ color: 'var(--text)' }}>
                <strong>Key Buildup:</strong> {stage.milestoneBeat}
              </span>
              <button
                type="button"
                onClick={() => {
                  onSelectSaga(stage.sagaId);
                  document
                    .getElementById('timeline')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="min-h-[36px] font-semibold inline-flex items-center gap-1.5 cursor-pointer hover:underline"
                style={{ color: 'var(--info-text)' }}
              >
                <Compass className="w-3.5 h-3.5" />
                Explore Saga
              </button>
            </div>
          </div>

          {/* Right: Animated Anime-Style Character Clash */}
          <div className="lg:col-span-5 flex items-end justify-center gap-3 sm:gap-5 min-h-[220px] sm:min-h-[250px] relative overflow-hidden rounded-xl px-2">
            <div
              className="absolute inset-0 pointer-events-none animate-speed-sweep"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(0deg, transparent, transparent 14px, rgba(229, 185, 60, 0.12) 14px, rgba(229, 185, 60, 0.12) 16px)',
              }}
            />

            <div className="relative flex flex-col items-center gap-1.5 z-10">
              <img
                src={stage.leadCharacter}
                alt={stage.leadName}
                className="h-44 sm:h-52 w-36 sm:w-40 object-contain object-bottom drop-shadow-lg animate-anime-left"
              />
              <span
                className="px-2.5 py-0.5 rounded-full border text-[11px] font-semibold"
                style={{
                  backgroundColor: 'var(--surface-1)',
                  borderColor: 'var(--border)',
                  color: 'var(--text)',
                }}
              >
                {stage.leadName}
              </span>
            </div>

            <div className="relative z-10 pb-16 flex flex-col items-center justify-center">
              <div
                className="absolute w-12 h-12 rounded-full border-2 animate-shockwave pointer-events-none"
                style={{ borderColor: 'var(--gold)' }}
              />
              <div className="animate-clash-spark">
                <span
                  className="text-sm sm:text-base font-extrabold"
                  style={{ color: 'var(--gold)' }}
                >
                  VS
                </span>
              </div>
            </div>

            <div className="relative flex flex-col items-center gap-1.5 z-10">
              <img
                src={stage.rivalCharacter}
                alt={stage.rivalName}
                className="h-44 sm:h-52 w-36 sm:w-40 object-contain object-bottom drop-shadow-lg animate-anime-right"
              />
              <span
                className="px-2.5 py-0.5 rounded-full border text-[11px] font-semibold"
                style={{
                  backgroundColor: 'var(--surface-1)',
                  borderColor: 'var(--border)',
                  color: 'var(--text)',
                }}
              >
                {stage.rivalName}
              </span>
            </div>
          </div>
        </div>

        {/* Interactive Voyage Scrubber */}
        <div
          className="relative border-t px-4 sm:px-6 py-4 space-y-3"
          style={{
            backgroundColor: 'var(--surface-2)',
            borderColor: 'var(--border)',
          }}
        >
          <div
            className="relative h-2 w-full rounded-full border"
            style={{
              backgroundColor: 'var(--bg)',
              borderColor: 'var(--border)',
            }}
          >
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${progressPct}%`,
                backgroundColor: 'var(--gold)',
              }}
            />
            <div
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 rounded-full border-2 flex items-center justify-center shadow-md transition-all duration-500"
              style={{
                left: `${progressPct}%`,
                backgroundColor: 'var(--bg)',
                borderColor: 'var(--gold)',
              }}
            >
              <Compass className="w-3 h-3" style={{ color: 'var(--gold)' }} />
            </div>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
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
                  className="min-h-[38px] px-2.5 py-1 rounded-md text-[11px] font-semibold whitespace-nowrap border transition-colors cursor-pointer tabular-nums"
                  style={
                    active
                      ? {
                          backgroundColor: 'var(--gold)',
                          borderColor: 'var(--gold)',
                          color: 'var(--gold-fg)',
                        }
                      : idx < activeIndex
                        ? {
                            backgroundColor: 'var(--info-soft)',
                            borderColor: 'var(--info)',
                            color: 'var(--info-text)',
                          }
                        : {
                            backgroundColor: 'var(--surface-1)',
                            borderColor: 'var(--border)',
                            color: 'var(--text-muted)',
                          }
                  }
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
