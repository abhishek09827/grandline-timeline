import { useCallback, useEffect, useMemo, useState } from 'react';
import { ARCS } from '../data/arcs';
import { EPISODES } from '../data/episodes';
import { SAGAS } from '../data/sagas';
import type { UserProgress, WatchOrderMode } from '../types/timeline';

const STORAGE_KEY = 'grandline-timeline-progress-v1';

const DEFAULT_PROGRESS: UserProgress = {
  watchedEpisodes: [],
  watchedMovies: [],
  lastWatchedEpisode: null,
  spoilerProtection: true,
  watchOrderMode: 'chronological',
  updatedAt: new Date().toISOString(),
};

function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      watchedEpisodes: Array.isArray(parsed.watchedEpisodes)
        ? parsed.watchedEpisodes.filter((n) => typeof n === 'number' && n >= 1)
        : [],
      watchedMovies: Array.isArray(parsed.watchedMovies)
        ? parsed.watchedMovies.filter((id) => typeof id === 'string')
        : [],
      lastWatchedEpisode:
        typeof parsed.lastWatchedEpisode === 'number' ? parsed.lastWatchedEpisode : null,
      spoilerProtection:
        typeof parsed.spoilerProtection === 'boolean' ? parsed.spoilerProtection : true,
      watchOrderMode: parsed.watchOrderMode ?? 'chronological',
      updatedAt: parsed.updatedAt ?? new Date().toISOString(),
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useTimelineProgress() {
  const [progress, setProgress] = useState<UserProgress>(loadProgress);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const watchedSet = useMemo(
    () => new Set(progress.watchedEpisodes),
    [progress.watchedEpisodes]
  );

  const watchedMoviesSet = useMemo(
    () => new Set(progress.watchedMovies),
    [progress.watchedMovies]
  );

  const toggleEpisode = useCallback((epNum: number) => {
    setProgress((prev) => {
      const next = new Set(prev.watchedEpisodes);
      let lastWatched = prev.lastWatchedEpisode;
      if (next.has(epNum)) {
        next.delete(epNum);
        if (lastWatched === epNum) {
          const sorted = Array.from(next).sort((a, b) => a - b);
          lastWatched = sorted.length > 0 ? sorted[sorted.length - 1] : null;
        }
      } else {
        next.add(epNum);
        lastWatched = epNum;
      }
      return {
        ...prev,
        watchedEpisodes: Array.from(next).sort((a, b) => a - b),
        lastWatchedEpisode: lastWatched,
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  const markEpisodeRange = useCallback(
    (start: number, end: number, watched: boolean, canonOnly = false) => {
      setProgress((prev) => {
        const next = new Set(prev.watchedEpisodes);
        for (let i = start; i <= end; i++) {
          const ep = EPISODES[i - 1];
          if (!ep) continue;
          if (canonOnly && (ep.type === 'filler' || ep.type === 'recap')) continue;
          if (watched) next.add(i);
          else next.delete(i);
        }
        const sorted = Array.from(next).sort((a, b) => a - b);
        return {
          ...prev,
          watchedEpisodes: sorted,
          lastWatchedEpisode: watched
            ? end
            : sorted.length > 0
              ? sorted[sorted.length - 1]
              : null,
          updatedAt: new Date().toISOString(),
        };
      });
    },
    []
  );

  const markUpToEpisode = useCallback(
    (epNum: number) => {
      markEpisodeRange(1, epNum, true, progress.watchOrderMode === 'canon-only' || progress.watchOrderMode === 'canon-plus-movies');
    },
    [markEpisodeRange, progress.watchOrderMode]
  );

  const toggleMovie = useCallback((movieId: string) => {
    setProgress((prev) => {
      const next = new Set(prev.watchedMovies);
      if (next.has(movieId)) next.delete(movieId);
      else next.add(movieId);
      return {
        ...prev,
        watchedMovies: Array.from(next),
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  const setSpoilerProtection = useCallback((enabled: boolean) => {
    setProgress((prev) => ({
      ...prev,
      spoilerProtection: enabled,
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const setWatchOrderMode = useCallback((mode: WatchOrderMode) => {
    setProgress((prev) => ({
      ...prev,
      watchOrderMode: mode,
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress({
      ...DEFAULT_PROGRESS,
      updatedAt: new Date().toISOString(),
    });
  }, []);

  const importProgress = useCallback((rawJson: string): boolean => {
    try {
      const parsed = JSON.parse(rawJson) as Partial<UserProgress>;
      if (!Array.isArray(parsed.watchedEpisodes)) return false;
      setProgress({
        watchedEpisodes: parsed.watchedEpisodes.filter(
          (n) => typeof n === 'number' && n >= 1 && n <= EPISODES.length
        ),
        watchedMovies: Array.isArray(parsed.watchedMovies)
          ? parsed.watchedMovies.filter((id) => typeof id === 'string')
          : [],
        lastWatchedEpisode:
          typeof parsed.lastWatchedEpisode === 'number' ? parsed.lastWatchedEpisode : null,
        spoilerProtection:
          typeof parsed.spoilerProtection === 'boolean' ? parsed.spoilerProtection : true,
        watchOrderMode: parsed.watchOrderMode ?? 'chronological',
        updatedAt: new Date().toISOString(),
      });
      return true;
    } catch {
      return false;
    }
  }, []);

  const canonOnlyMode =
    progress.watchOrderMode === 'canon-only' ||
    progress.watchOrderMode === 'canon-plus-movies';

  const nextUnwatchedEpisode = useMemo(() => {
    for (const ep of EPISODES) {
      if (canonOnlyMode && (ep.type === 'filler' || ep.type === 'recap')) continue;
      if (!watchedSet.has(ep.number)) return ep;
    }
    return null;
  }, [watchedSet, canonOnlyMode]);

  const highestWatchedEpisode = useMemo(() => {
    if (progress.watchedEpisodes.length === 0) return 0;
    return progress.watchedEpisodes[progress.watchedEpisodes.length - 1];
  }, [progress.watchedEpisodes]);

  const stats = useMemo(() => {
    const relevantEpisodes = canonOnlyMode
      ? EPISODES.filter((e) => e.type !== 'filler' && e.type !== 'recap')
      : EPISODES;

    let watchedRelevant = 0;
    for (const ep of relevantEpisodes) {
      if (watchedSet.has(ep.number)) watchedRelevant++;
    }

    const totalRelevant = relevantEpisodes.length;
    const percentage =
      totalRelevant > 0 ? Math.round((watchedRelevant / totalRelevant) * 100) : 0;

    const currentEpisode = nextUnwatchedEpisode ?? EPISODES[EPISODES.length - 1];
    const currentSaga =
      SAGAS.find((s) => s.id === currentEpisode.sagaId) ?? SAGAS[0];
    const currentArc = ARCS.find((a) => a.id === currentEpisode.arcId) ?? ARCS[0];

    return {
      watchedTotal: watchedSet.size,
      totalEpisodes: EPISODES.length,
      watchedRelevant,
      totalRelevant,
      percentage,
      watchedMoviesCount: watchedMoviesSet.size,
      currentSaga,
      currentArc,
    };
  }, [watchedSet, watchedMoviesSet, canonOnlyMode, nextUnwatchedEpisode]);

  return {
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
  };
}
