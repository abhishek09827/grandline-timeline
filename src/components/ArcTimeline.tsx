import {
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  EyeOff,
  Film,
  MapPin,
  Star,
  Users,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { ARCS } from '../data/arcs';
import { SAGA_CRESTS } from '../data/crests';
import { EPISODES } from '../data/episodes';
import { MOVIES_AND_SPECIALS } from '../data/movies';
import { SAGAS } from '../data/sagas';
import {
  ARC_ARTWORK_IMAGES,
  ARC_JOLLY_ROGERS,
  resolveCharacterRender,
} from '../data/visualAssets';
import type {
  Arc,
  Episode,
  MovieSpecial,
  TimelineFilterType,
  WatchOrderMode,
} from '../types/timeline';
import {
  getTypeBadgeStyle,
  isEpisodeSpoilerProtected,
} from '../utils/timelineHelpers';

interface ArcTimelineProps {
  selectedSagaId: string | null;
  searchQuery: string;
  contentFilter: TimelineFilterType;
  watchOrderMode: WatchOrderMode;
  milestonesOnly: boolean;
  watchedSet: Set<number>;
  watchedMoviesSet: Set<string>;
  spoilerProtection: boolean;
  highestWatchedEpisode: number;
  focusedArcId: string | null;
  onToggleEpisode: (epNum: number) => void;
  onMarkArc: (startEp: number, endEp: number, watched: boolean) => void;
  onToggleMovie: (movieId: string) => void;
  onOpenEpisode: (ep: Episode) => void;
  onOpenMovie: (movie: MovieSpecial) => void;
}

export function ArcTimeline({
  selectedSagaId,
  searchQuery,
  contentFilter,
  watchOrderMode,
  milestonesOnly,
  watchedSet,
  watchedMoviesSet,
  spoilerProtection,
  highestWatchedEpisode,
  focusedArcId,
  onToggleEpisode,
  onMarkArc,
  onToggleMovie,
  onOpenEpisode,
  onOpenMovie,
}: ArcTimelineProps) {
  const [expandedArcs, setExpandedArcs] = useState<Set<string>>(
    () => new Set(['romance-dawn'])
  );

  useEffect(() => {
    if (focusedArcId) {
      setExpandedArcs((prev) => {
        const next = new Set(prev);
        next.add(focusedArcId);
        return next;
      });
    }
  }, [focusedArcId]);

  const toggleArcExpanded = (arcId: string) => {
    setExpandedArcs((prev) => {
      const next = new Set(prev);
      if (next.has(arcId)) next.delete(arcId);
      else next.add(arcId);
      return next;
    });
  };

  const canonOnlyMode =
    watchOrderMode === 'canon-only' || watchOrderMode === 'canon-plus-movies';
  const showInlineMovies =
    (watchOrderMode === 'chronological' || watchOrderMode === 'canon-plus-movies') &&
    (contentFilter === 'all' || contentFilter === 'optional');

  const query = searchQuery.trim().toLowerCase();

  // Search mode: show matching arcs, movies, and episodes directly
  const searchResults = useMemo(() => {
    if (!query) return null;

    const matchingArcs = ARCS.filter(
      (a) =>
        (!selectedSagaId || a.sagaId === selectedSagaId) &&
        (a.name.toLowerCase().includes(query) ||
          a.location.toLowerCase().includes(query) ||
          a.description.toLowerCase().includes(query) ||
          a.keyCharacters.some((c) => c.toLowerCase().includes(query)))
    );

    const matchingMovies = MOVIES_AND_SPECIALS.filter(
      (m) =>
        (!selectedSagaId || m.sagaId === selectedSagaId) &&
        (m.title.toLowerCase().includes(query) ||
          m.synopsis.toLowerCase().includes(query) ||
          m.keyCharacters.some((c) => c.toLowerCase().includes(query)))
    );

    const matchingEpisodes = EPISODES.filter((ep) => {
      if (selectedSagaId && ep.sagaId !== selectedSagaId) return false;
      if (canonOnlyMode && (ep.type === 'filler' || ep.type === 'recap')) return false;
      if (
        contentFilter !== 'all' &&
        contentFilter !== 'optional' &&
        ep.type !== contentFilter
      ) {
        return false;
      }
      if (milestonesOnly && !ep.isMilestone) return false;
      return (
        String(ep.number) === query ||
        ep.title.toLowerCase().includes(query) ||
        ep.synopsis.toLowerCase().includes(query) ||
        ep.location.toLowerCase().includes(query) ||
        ep.characters.some((c) => c.toLowerCase().includes(query))
      );
    }).slice(0, 60);

    return { matchingArcs, matchingMovies, matchingEpisodes };
  }, [query, selectedSagaId, canonOnlyMode, contentFilter, milestonesOnly]);

  const visibleSagas = useMemo(() => {
    return SAGAS.filter((s) => !selectedSagaId || s.id === selectedSagaId);
  }, [selectedSagaId]);

  const getFilteredEpisodesForArc = (arc: Arc): Episode[] => {
    return EPISODES.filter((ep) => {
      if (ep.arcId !== arc.id) return false;
      if (canonOnlyMode && (ep.type === 'filler' || ep.type === 'recap')) return false;
      if (
        contentFilter !== 'all' &&
        contentFilter !== 'optional' &&
        ep.type !== contentFilter
      ) {
        return false;
      }
      if (milestonesOnly && !ep.isMilestone) return false;
      return true;
    });
  };

  if (searchResults) {
    const totalHits =
      searchResults.matchingArcs.length +
      searchResults.matchingMovies.length +
      searchResults.matchingEpisodes.length;

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between text-sm text-slate-300">
          <span>
            Search results for <strong className="text-gold-bright">"{searchQuery}"</strong>:{' '}
            {totalHits} match{totalHits === 1 ? '' : 'es'}
          </span>
        </div>

        {totalHits === 0 && (
          <div className="rounded-xl bg-ocean-panel/70 border border-ocean-border p-8 text-center text-slate-400 text-sm">
            No matching arcs, episodes, characters, or movies found. Try another search term or clear filters.
          </div>
        )}

        {searchResults.matchingArcs.length > 0 && (
          <div className="space-y-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-ocean-sky">
              Matching Arcs ({searchResults.matchingArcs.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {searchResults.matchingArcs.map((arc) => {
                const badge = getTypeBadgeStyle(arc.type);
                return (
                  <div
                    key={arc.id}
                    className="rounded-lg bg-ocean-panel border border-ocean-border p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display font-bold text-parchment">{arc.name}</span>
                      <span className={`px-2 py-0.5 rounded text-[11px] border ${badge.bgClass} ${badge.textClass} ${badge.borderClass}`}>
                        {badge.label}
                      </span>
                    </div>
                    <div className="text-xs text-gold-bright">
                      EP {arc.startEpisode}–{arc.endEpisode} · {arc.location}
                    </div>
                    <p className="text-xs text-slate-300 line-clamp-2">{arc.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {searchResults.matchingMovies.length > 0 && (
          <div className="space-y-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gold">
              Matching Movies &amp; Specials ({searchResults.matchingMovies.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {searchResults.matchingMovies.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onOpenMovie(m)}
                  className="text-left rounded-lg bg-ocean-panel border border-gold/40 hover:border-gold p-4 space-y-1.5 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-bold text-parchment">{m.title}</span>
                    <span className="text-xs text-gold-bright">{m.releaseYear}</span>
                  </div>
                  <div className="text-xs text-ocean-sky">{m.placementNote}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {searchResults.matchingEpisodes.length > 0 && (
          <div className="space-y-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-parchment">
              Matching Episodes (showing up to 60)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {searchResults.matchingEpisodes.map((ep) => {
                const isWatched = watchedSet.has(ep.number);
                const protectedEp = isEpisodeSpoilerProtected(
                  ep,
                  spoilerProtection,
                  watchedSet,
                  highestWatchedEpisode
                );
                const badge = getTypeBadgeStyle(ep.type);
                return (
                  <div
                    key={ep.number}
                    className={`rounded-lg border p-3 flex items-center justify-between gap-3 ${
                      isWatched
                        ? 'bg-canon/10 border-canon/40'
                        : 'bg-ocean-panel border-ocean-border'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onOpenEpisode(ep)}
                      className="flex-1 text-left min-w-0 cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-display text-xs font-bold text-gold-bright">
                          EP {ep.number}
                        </span>
                        <span className={`px-1.5 py-0.5 rounded text-[10px] border ${badge.bgClass} ${badge.textClass} ${badge.borderClass}`}>
                          {badge.label}
                        </span>
                        {ep.isMilestone && <Star className="w-3 h-3 text-gold-bright fill-gold-bright" />}
                      </div>
                      <div
                        className={`text-sm font-medium truncate mt-0.5 ${
                          protectedEp ? 'blur-[4px] select-none text-slate-400' : 'text-parchment'
                        }`}
                      >
                        {ep.title}
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleEpisode(ep.number)}
                      aria-label={`Mark Episode ${ep.number} as watched`}
                      className={`w-7 h-7 rounded-md border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                        isWatched
                          ? 'bg-canon border-canon text-white'
                          : 'bg-ocean-deep border-ocean-border text-slate-400 hover:border-gold'
                      }`}
                    >
                      <Check className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Standard Chronological Timeline View
  return (
    <div className="space-y-10">
      {contentFilter === 'optional' && (
        <div className="rounded-lg bg-ocean-panel border border-gold/40 p-4 text-xs text-parchment flex items-center justify-between">
          <span>Showing inline Movies &amp; Specials placement along the timeline.</span>
          <a href="#movies-specials" className="text-gold-bright underline font-semibold">
            Jump to full Movies &amp; Specials index
          </a>
        </div>
      )}

      {visibleSagas.map((saga) => {
        const sagaArcs = ARCS.filter((a) => {
          if (a.sagaId !== saga.id) return false;
          if (canonOnlyMode && a.type === 'filler') return false;
          if (contentFilter === 'optional') return true;
          const eps = getFilteredEpisodesForArc(a);
          return eps.length > 0;
        });

        if (sagaArcs.length === 0) return null;
        const crest = SAGA_CRESTS[saga.crestId];

        return (
          <div key={saga.id} className="space-y-5">
            {/* Saga Banner Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-ocean-border">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-ocean-panel border border-gold/40 flex items-center justify-center shrink-0">
                  <svg
                    className="w-7 h-7"
                    viewBox="0 0 48 48"
                    fill="none"
                    dangerouslySetInnerHTML={{ __html: crest?.symbolPath ?? '' }}
                  />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-ocean-sky">
                    Saga {saga.order} · {saga.seaRegion} · EP {saga.startEpisode}–{saga.endEpisode}
                    {saga.isOngoing ? '+' : ''}
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-parchment">
                    {saga.name}
                  </h3>
                </div>
              </div>
              <p className="text-xs text-slate-400 max-w-md">{saga.subtitle}</p>
            </div>

            {/* Vertical Route Line for Arcs */}
            <div className="relative pl-6 sm:pl-8 space-y-5 before:content-[''] before:absolute before:left-2.5 sm:before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-gold/60 before:via-ocean-primary/50 before:to-ocean-border">
              {sagaArcs.map((arc) => {
                const arcEpisodes = getFilteredEpisodesForArc(arc);
                const arcMovies = showInlineMovies
                  ? MOVIES_AND_SPECIALS.filter((m) => m.arcId === arc.id)
                  : [];

                const watchedInArc = arcEpisodes.filter((e) =>
                  watchedSet.has(e.number)
                ).length;
                const arcPct =
                  arcEpisodes.length > 0
                    ? Math.round((watchedInArc / arcEpisodes.length) * 100)
                    : 0;
                const arcComplete =
                  arcEpisodes.length > 0 && watchedInArc === arcEpisodes.length;
                const isExpanded = expandedArcs.has(arc.id);
                const badge = getTypeBadgeStyle(arc.type);
                const arcArtwork = ARC_ARTWORK_IMAGES[arc.id];
                const jollyRoger = ARC_JOLLY_ROGERS[arc.id];
                const charRender = resolveCharacterRender(
                  arc.keyCharacters,
                  arc.id,
                  arc.sagaId
                );

                return (
                  <div key={arc.id} id={`arc-${arc.id}`} className="relative space-y-3">
                    {/* Timeline Node Dot */}
                    <div
                      className={`absolute -left-[21px] sm:-left-[25px] top-5 w-3.5 h-3.5 rounded-full border-2 ${
                        arcComplete
                          ? 'bg-canon border-emerald-300'
                          : watchedInArc > 0
                            ? 'bg-gold-bright border-ocean-deep'
                            : 'bg-ocean-deep border-ocean-sky'
                      }`}
                    />

                    {/* Arc Card */}
                    {contentFilter !== 'optional' && (
                      <div
                        className={`rounded-xl border overflow-hidden transition-all ${
                          arcComplete
                            ? 'bg-ocean-panel/80 border-canon/50'
                            : 'bg-ocean-panel/90 border-ocean-border hover:border-ocean-sky/40'
                        }`}
                      >
                        {arcArtwork && (
                          <div className="relative h-24 sm:h-28 w-full overflow-hidden bg-ocean-deep">
                            <img
                              src={arcArtwork}
                              alt={arc.name}
                              loading="lazy"
                              className="w-full h-full object-cover opacity-70"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-ocean-panel via-ocean-panel/30 to-transparent" />
                          </div>
                        )}
                        <div className="p-4 sm:p-5 space-y-3 relative">
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => toggleArcExpanded(arc.id)}
                              className="flex items-start gap-2.5 text-left group cursor-pointer"
                            >
                              <span className="mt-1 text-slate-400 group-hover:text-gold-bright transition-colors">
                                {isExpanded ? (
                                  <ChevronDown className="w-4 h-4" />
                                ) : (
                                  <ChevronRight className="w-4 h-4" />
                                )}
                              </span>
                              {jollyRoger && (
                                <img
                                  src={jollyRoger.img}
                                  alt={jollyRoger.label}
                                  title={jollyRoger.label}
                                  loading="lazy"
                                  className="w-9 h-9 object-contain shrink-0 rounded bg-ocean-deep/70 p-1 border border-ocean-border"
                                />
                              )}
                              <div className="space-y-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <h4 className="font-display text-lg font-bold text-parchment group-hover:text-gold-bright transition-colors">
                                    {arc.name}
                                  </h4>
                                  <span
                                    className={`px-2 py-0.5 rounded text-[11px] font-medium border ${badge.bgClass} ${badge.textClass} ${badge.borderClass}`}
                                  >
                                    {badge.label}
                                  </span>
                                  <span className="text-xs font-semibold text-gold-bright">
                                    EP {arc.startEpisode}–{arc.endEpisode}
                                  </span>
                                </div>

                                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
                                  <span className="flex items-center gap-1">
                                    <MapPin className="w-3 h-3 text-ocean-sky" />
                                    {arc.location}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Users className="w-3 h-3 text-gold" />
                                    {arc.keyCharacters.slice(0, 4).join(', ')}
                                  </span>
                                </div>
                              </div>
                            </button>

                            <div className="flex items-center gap-2.5 shrink-0 self-start">
                              <img
                                src={charRender.img}
                                alt={charRender.name}
                                title={charRender.name}
                                loading="lazy"
                                className="w-14 h-14 object-contain rounded-lg bg-ocean-deep/75 border border-ocean-border p-1"
                              />
                              <span className="text-xs font-semibold text-slate-300">
                                {watchedInArc}/{arcEpisodes.length} ({arcPct}%)
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  onMarkArc(arc.startEpisode, arc.endEpisode, !arcComplete)
                                }
                                className={`px-2.5 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer ${
                                  arcComplete
                                    ? 'bg-canon/25 border-canon/60 text-emerald-200 hover:bg-canon/35'
                                    : 'bg-ocean-deep border-ocean-border text-slate-200 hover:border-gold/60 hover:text-gold-bright'
                                }`}
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                {arcComplete ? 'Completed' : 'Mark Arc'}
                              </button>
                            </div>
                          </div>

                          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pl-6">
                            {arc.description}
                          </p>

                          {arc.watchNote && (
                            <div className="ml-6 px-3 py-2 rounded-lg bg-ocean-deep/80 border border-amber-500/30 text-xs text-amber-200/90">
                              <strong className="text-amber-300">Navigator’s Note:</strong>{' '}
                              {arc.watchNote}
                            </div>
                          )}

                          {/* Arc Progress Bar */}
                          <div className="pl-6">
                            <div className="h-1.5 w-full rounded-full bg-ocean-deep overflow-hidden">
                              <div
                                className="h-full transition-all duration-300"
                                style={{
                                  width: `${arcPct}%`,
                                  backgroundColor: arcComplete ? '#2e7d5b' : '#38bdf8',
                                }}
                              />
                            </div>
                          </div>
                        </div>

                        {/* Expanded Episode List */}
                        {isExpanded && (
                          <div className="border-t border-ocean-border/80 bg-ocean-deep/60 p-4 sm:p-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                              {arcEpisodes.map((ep) => {
                                const isWatched = watchedSet.has(ep.number);
                                const protectedEp = isEpisodeSpoilerProtected(
                                  ep,
                                  spoilerProtection,
                                  watchedSet,
                                  highestWatchedEpisode
                                );
                                const epBadge = getTypeBadgeStyle(ep.type);

                                return (
                                  <div
                                    key={ep.number}
                                    className={`rounded-lg border p-2.5 flex items-center justify-between gap-2.5 transition-colors ${
                                      isWatched
                                        ? 'bg-canon/15 border-canon/50'
                                        : 'bg-ocean-navy/85 border-ocean-border hover:border-ocean-sky/50'
                                    }`}
                                  >
                                    <button
                                      type="button"
                                      onClick={() => onOpenEpisode(ep)}
                                      className="flex-1 text-left min-w-0 cursor-pointer"
                                    >
                                      <div className="flex items-center gap-1.5">
                                        <span className="font-display text-xs font-bold text-gold-bright">
                                          EP {ep.number}
                                        </span>
                                        <span
                                          className={`px-1.5 py-0.5 rounded text-[10px] border ${epBadge.bgClass} ${epBadge.textClass} ${epBadge.borderClass}`}
                                        >
                                          {epBadge.label}
                                        </span>
                                        {ep.isMilestone && (
                                          <Star
                                            className="w-3 h-3 text-gold-bright fill-gold-bright shrink-0"
                                            aria-label="Key Milestone"
                                          />
                                        )}
                                        {protectedEp && (
                                          <EyeOff
                                            className="w-3 h-3 text-slate-500 shrink-0"
                                            aria-label="Spoiler Protected"
                                          />
                                        )}
                                      </div>
                                      <div
                                        className={`text-xs font-medium truncate mt-1 ${
                                          protectedEp
                                            ? 'blur-[4px] select-none text-slate-400'
                                            : 'text-slate-200'
                                        }`}
                                      >
                                        {ep.title}
                                      </div>
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() => onToggleEpisode(ep.number)}
                                      aria-label={`Mark Episode ${ep.number} as watched`}
                                      className={`w-7 h-7 rounded border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                                        isWatched
                                          ? 'bg-canon border-canon text-white'
                                          : 'bg-ocean-deep border-ocean-border text-slate-400 hover:border-gold'
                                      }`}
                                    >
                                      <Check className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Inline Movie / Special Placement Nodes */}
                    {arcMovies.map((movie) => {
                      const isWatched = watchedMoviesSet.has(movie.id);
                      return (
                        <div
                          key={movie.id}
                          className={`rounded-xl border p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                            isWatched
                              ? 'bg-canon/15 border-canon/50'
                              : 'bg-ocean-navy/90 border-gold/40'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => onOpenMovie(movie)}
                            className="flex items-start gap-3 text-left cursor-pointer"
                          >
                            <div className="w-9 h-9 rounded-lg bg-gold/15 border border-gold/50 flex items-center justify-center shrink-0">
                              <Film className="w-4 h-4 text-gold-bright" />
                            </div>
                            <div className="space-y-0.5">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-bright">
                                  {movie.kind === 'movie'
                                    ? `Film #${movie.number}`
                                    : 'TV Special'}{' '}
                                  · {movie.releaseYear}
                                </span>
                                <span className="text-[11px] text-slate-400 flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  {movie.runtimeMinutes} min
                                </span>
                                <span className="px-1.5 py-0.5 rounded text-[10px] bg-ocean-deep border border-ocean-border text-ocean-sky">
                                  Watch after EP {movie.watchAfterEpisode}
                                </span>
                              </div>
                              <div className="font-display text-sm font-bold text-parchment hover:text-gold-bright transition-colors">
                                {movie.title}
                              </div>
                              <p className="text-xs text-slate-400 line-clamp-1">
                                {movie.placementNote}
                              </p>
                            </div>
                          </button>

                          <button
                            type="button"
                            onClick={() => onToggleMovie(movie.id)}
                            className={`px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-1.5 shrink-0 self-start sm:self-center cursor-pointer transition-colors ${
                              isWatched
                                ? 'bg-canon/25 border-canon/60 text-emerald-200'
                                : 'bg-ocean-deep border-ocean-border text-slate-200 hover:border-gold/60'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5" />
                            {isWatched ? 'Watched' : 'Mark Watched'}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
