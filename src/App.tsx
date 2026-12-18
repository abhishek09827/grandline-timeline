import { Anchor, Compass } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ArcTimeline } from './components/ArcTimeline';
import { CrewShowcase } from './components/CrewShowcase';
import { EpisodeDrawer } from './components/EpisodeDrawer';
import { HeroSection } from './components/HeroSection';
import { MoviesSection } from './components/MoviesSection';
import { Navbar } from './components/Navbar';
import { SagaNavigator } from './components/SagaNavigator';
import { SponsorRail } from './components/SponsorRail';
import { StoryBuildup } from './components/StoryBuildup';
import { TimelineControls } from './components/TimelineControls';
import { VoyageToast, type ToastPayload } from './components/VoyageToast';
import { EPISODES, TOTAL_EPISODES } from './data/episodes';
import { useTimelineProgress } from './hooks/useTimelineProgress';
import type { Episode, MovieSpecial, TimelineFilterType } from './types/timeline';

export function App() {
  const {
    progress,
    watchedSet,
    watchedMoviesSet,
    nextUnwatchedEpisode,
    highestWatchedEpisode,
    stats,
    toggleEpisode,
    markEpisodeRange,
    markUpToEpisode,
    toggleMovie,
    setSpoilerProtection,
    setWatchOrderMode,
    resetProgress,
    importProgress,
  } = useTimelineProgress();

  const [selectedSagaId, setSelectedSagaId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [contentFilter, setContentFilter] = useState<TimelineFilterType>('all');
  const [milestonesOnly, setMilestonesOnly] = useState(false);
  const [focusedArcId, setFocusedArcId] = useState<string | null>(null);

  const [activeEpisode, setActiveEpisode] = useState<Episode | null>(null);
  const [activeMovie, setActiveMovie] = useState<MovieSpecial | null>(null);
  const [toast, setToast] = useState<ToastPayload | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(t);
  }, [toast]);

  const showCelebration = (payload: Omit<ToastPayload, 'id'>) => {
    setToast({ ...payload, id: Date.now() });
  };

  const handleToggleEpisodeWithToast = (epNum: number) => {
    const wasWatched = watchedSet.has(epNum);
    toggleEpisode(epNum);
    if (!wasWatched) {
      const ep = EPISODES[epNum - 1];
      showCelebration({
        kind: 'episode',
        title: `Episode ${epNum} Logged!`,
        subtitle: ep?.title ?? 'Added to your Grand Line Logbook',
        image: 'assets/drive/jolly-rogers/straw-hat-pirates.png',
      });
    }
  };

  const handleToggleMovieWithToast = (movieId: string) => {
    const wasWatched = watchedMoviesSet.has(movieId);
    toggleMovie(movieId);
    if (!wasWatched) {
      showCelebration({
        kind: 'movie',
        title: 'Film / Special Logged!',
        subtitle: 'Bonus adventure charted in your logbook.',
        image: 'assets/drive/jolly-rogers/roger-pirates.png',
      });
    }
  };

  const canonOnlyMode =
    progress.watchOrderMode === 'canon-only' ||
    progress.watchOrderMode === 'canon-plus-movies';

  const handleContinueWatching = () => {
    const target = nextUnwatchedEpisode ?? EPISODES[EPISODES.length - 1];
    setSelectedSagaId(null);
    setFocusedArcId(target.arcId);
    setActiveMovie(null);
    setActiveEpisode(target);
  };

  const handleJumpToEpisode = (epNum: number) => {
    const ep = EPISODES[epNum - 1];
    if (!ep) return;
    setSelectedSagaId(null);
    setFocusedArcId(ep.arcId);
    setActiveMovie(null);
    setActiveEpisode(ep);
    setTimeout(() => {
      document.getElementById(`arc-${ep.arcId}`)?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Navbar
        spoilerProtection={progress.spoilerProtection}
        onToggleSpoiler={() => setSpoilerProtection(!progress.spoilerProtection)}
        progress={progress}
        onImportProgress={importProgress}
        onResetProgress={resetProgress}
      />

      <main className="flex-1">
        <HeroSection
          stats={stats}
          nextUnwatchedEpisode={nextUnwatchedEpisode}
          watchOrderMode={progress.watchOrderMode}
          onContinueWatching={handleContinueWatching}
          onMarkNextWatched={() => {
            if (nextUnwatchedEpisode) {
              handleToggleEpisodeWithToast(nextUnwatchedEpisode.number);
            }
          }}
        />

        <div className="max-w-[1680px] mx-auto px-4 sm:px-6 flex justify-center gap-6">
          <SponsorRail side="left" />

          <div className="flex-1 min-w-0">
            <StoryBuildup onSelectSaga={setSelectedSagaId} />

            <CrewShowcase onJumpToEpisode={handleJumpToEpisode} />

            <SagaNavigator
              selectedSagaId={selectedSagaId}
              onSelectSaga={setSelectedSagaId}
              watchedSet={watchedSet}
              canonOnlyMode={canonOnlyMode}
              onMarkSaga={(start, end, markWatched) => {
                markEpisodeRange(start, end, markWatched, canonOnlyMode);
                if (markWatched) {
                  showCelebration({
                    kind: 'saga',
                    title: 'Saga Completed!',
                    subtitle: `Episodes ${start}–${end} stamped in your Logbook!`,
                    image: 'assets/drive/characters/luffy.png',
                  });
                }
              }}
            />

            <section
              id="timeline"
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t space-y-6"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div className="space-y-2">
                <div
                  className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider"
                  style={{ color: 'var(--info-text)' }}
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>Episode Log</span>
                </div>
                <h2
                  className="text-2xl sm:text-3xl font-bold tracking-tight"
                  style={{ color: 'var(--text)' }}
                >
                  Chronological Episode &amp; Arc Timeline
                </h2>
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                  Expand any arc to track individual episodes, inspect canon/filler tags, and
                  follow movie placement along the Grand Line.
                </p>
              </div>

              <TimelineControls
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                contentFilter={contentFilter}
                onContentFilterChange={setContentFilter}
                watchOrderMode={progress.watchOrderMode}
                onWatchOrderChange={setWatchOrderMode}
                milestonesOnly={milestonesOnly}
                onToggleMilestonesOnly={() => setMilestonesOnly((v) => !v)}
                onJumpToEpisode={handleJumpToEpisode}
                maxEpisode={TOTAL_EPISODES}
              />

              <ArcTimeline
                selectedSagaId={selectedSagaId}
                searchQuery={searchQuery}
                contentFilter={contentFilter}
                watchOrderMode={progress.watchOrderMode}
                milestonesOnly={milestonesOnly}
                watchedSet={watchedSet}
                watchedMoviesSet={watchedMoviesSet}
                spoilerProtection={progress.spoilerProtection}
                highestWatchedEpisode={highestWatchedEpisode}
                focusedArcId={focusedArcId}
                currentEpisodeNumber={nextUnwatchedEpisode?.number ?? null}
                onToggleEpisode={handleToggleEpisodeWithToast}
                onMarkArc={(start, end, watched) => {
                  markEpisodeRange(start, end, watched, canonOnlyMode);
                  if (watched) {
                    showCelebration({
                      kind: 'arc',
                      title: 'Arc Cleared!',
                      subtitle: `Episodes ${start}–${end} marked watched!`,
                      image: 'assets/drive/jolly-rogers/straw-hat-pirates.png',
                    });
                  }
                }}
                onToggleMovie={handleToggleMovieWithToast}
                onOpenEpisode={(ep) => {
                  setActiveMovie(null);
                  setActiveEpisode(ep);
                }}
                onOpenMovie={(m) => {
                  setActiveEpisode(null);
                  setActiveMovie(m);
                }}
              />
            </section>

            <MoviesSection
              watchedMoviesSet={watchedMoviesSet}
              onToggleMovie={handleToggleMovieWithToast}
              onOpenMovie={(m) => {
                setActiveEpisode(null);
                setActiveMovie(m);
              }}
            />
          </div>

          <SponsorRail side="right" />
        </div>
      </main>

      <footer
        className="border-t py-8"
        style={{
          backgroundColor: 'var(--surface-1)',
          borderColor: 'var(--border)',
        }}
      >
        <div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs"
          style={{ color: 'var(--text-muted)' }}
        >
          <div className="flex items-center gap-2 font-semibold" style={{ color: 'var(--text)' }}>
            <Anchor className="w-4 h-4" style={{ color: 'var(--gold)' }} />
            <span>GrandLine Timeline — Every Episode. Every Adventure. One Grand Journey.</span>
          </div>
          <div className="tabular-nums">
            Story &amp; characters are as per the One Piece Anime (not manga) · Progress saved locally ·{' '}
            {TOTAL_EPISODES} episodes indexed
          </div>
        </div>
      </footer>

      <EpisodeDrawer
        episode={activeEpisode}
        movie={activeMovie}
        watchedSet={watchedSet}
        watchedMoviesSet={watchedMoviesSet}
        spoilerProtection={progress.spoilerProtection}
        highestWatchedEpisode={highestWatchedEpisode}
        onClose={() => {
          setActiveEpisode(null);
          setActiveMovie(null);
        }}
        onSelectEpisode={(ep) => {
          setActiveMovie(null);
          setActiveEpisode(ep);
        }}
        onToggleEpisode={handleToggleEpisodeWithToast}
        onMarkUpToEpisode={(epNum) => {
          markUpToEpisode(epNum);
          showCelebration({
            kind: 'arc',
            title: `Caught Up to EP ${epNum}!`,
            subtitle: 'Your Logbook and Bounty Rank have updated.',
            image: 'assets/drive/characters/luffy.png',
          });
        }}
        onToggleMovie={handleToggleMovieWithToast}
      />

      <VoyageToast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}

export default App;
