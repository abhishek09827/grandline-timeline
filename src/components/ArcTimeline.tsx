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
        <div className="text-sm" style={{ color: 'var(--text-muted)' }}>
          Search results for{' '}
          <strong style={{ color: 'var(--text)' }}>"{searchQuery}"</strong>:{' '}
          <span className="tabular-nums font-semibold" style={{ color: 'var(--info)' }}>
            {totalHits} match{totalHits === 1 ? '' : 'es'}
          </span>
        </div>

        {totalHits === 0 && (
          <div className="map-card p-8 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
            No matching arcs, episodes, characters, or movies found. Try another search term or clear filters.
          </div>
        )}

        {searchResults.matchingArcs.length > 0 && (
          <div className="space-y-3">
            <h3
              className="text-xs font-bold uppercase tracking-wider"
              style={{ color: 'var(--info)' }}
            >
              Matching Arcs ({searchResults.matchingArcs.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {searchResults.matchingArcs.map((arc) => {
                const badge = getTypeBadgeStyle(arc.type);
                return (
                  <div key={arc.id} className="map-card p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold" style={{ color: 'var(--text)' }}>
                        {arc.name}
                      </span>
                      <span
                        className="px-2 py-0.5 rounded-full text-[11px] font-semibold border"
                        style={{
                          backgroundColor: badge.bgColor,
                          color: badge.textColor,
                          borderColor: badge.borderColor,
                        }}
                      >
                        {badge.label}
                      </span>
                    </div>
                    <div
                      className="text-xs font-medium tabular-nums"
                      style={{ color: 'var(--info)' }}
                    >
                      EP {arc.startEpisode}–{arc.endEpisode} · {arc.location}
                    </div>
                    <p
                      className="text-xs line-clamp-2"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {arc.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {searchResults.matchingMovies.length > 0 && (
          <div className="space-y-3">
            <h3
              className="text-xs font-bold uppercase tracking-wider"
              style={{ color: 'var(--info)' }}
            >
              Matching Movies &amp; Specials ({searchResults.matchingMovies.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {searchResults.matchingMovies.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onOpenMovie(m)}
                  className="text-left map-card p-4 space-y-1.5 transition-colors cursor-pointer hover:border-[var(--info)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold" style={{ color: 'var(--text)' }}>
                      {m.title}
                    </span>
                    <span
                      className="text-xs tabular-nums font-semibold"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {m.releaseYear}
                    </span>
                  </div>
                  <div className="text-xs" style={{ color: 'var(--info)' }}>
                    {m.placementNote}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {searchResults.matchingEpisodes.length > 0 && (
          <div className="space-y-3">
            <h3
              className="text-xs font-bold uppercase tracking-wider"
              style={{ color: 'var(--text)' }}
            >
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
                    className="map-card p-3 flex items-center justify-between gap-3"
                    style={
                      isWatched
                        ? {
                            backgroundColor: 'var(--success-soft)',
                            borderColor: 'var(--success)',
                          }
                        : undefined
                    }
                  >
                    <button
                      type="button"
                      onClick={() => onOpenEpisode(ep)}
                      className="flex-1 text-left min-w-0 min-h-[44px] flex flex-col justify-center cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="text-xs font-bold tabular-nums"
                          style={{ color: 'var(--text)' }}
                        >
                          EP {ep.number}
                        </span>
                        <span
                          className="px-1.5 py-0.5 rounded-full text-[10px] font-semibold border"
                          style={{
                            backgroundColor: badge.bgColor,
                            color: badge.textColor,
                            borderColor: badge.borderColor,
                          }}
                        >
                          {badge.label}
                        </span>
                        {ep.isMilestone && (
                          <Star
                            className="w-3 h-3 shrink-0"
                            style={{ color: 'var(--primary)', fill: 'var(--primary)' }}
                          />
                        )}
                      </div>
                      <div
                        className={`text-sm font-medium truncate mt-0.5 ${
                          protectedEp ? 'blur-[4px] select-none' : ''
                        }`}
                        style={{ color: protectedEp ? 'var(--text-muted)' : 'var(--text)' }}
                      >
                        {ep.title}
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleEpisode(ep.number)}
                      aria-label={`Mark Episode ${ep.number} as watched`}
                      className="min-w-[44px] min-h-[44px] rounded-lg border flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                      style={
                        isWatched
                          ? {
                              backgroundColor: 'var(--success)',
                              borderColor: 'var(--success)',
                              color: 'var(--primary-fg)',
                            }
                          : {
                              backgroundColor: 'var(--surface-2)',
                              borderColor: 'var(--border)',
                              color: 'var(--text-muted)',
                            }
                      }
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

  return (
    <div className="space-y-10">
      {contentFilter === 'optional' && (
        <div className="map-card p-4 text-xs flex flex-wrap items-center justify-between gap-2">
          <span style={{ color: 'var(--text)' }}>
            Showing inline Movies &amp; Specials placement along the timeline.
          </span>
          <a
            href="#movies-specials"
            className="underline font-semibold"
            style={{ color: 'var(--info)' }}
          >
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
        const sagaAccentVar = `var(--saga-${saga.order})`;

        return (
          <div key={saga.id} className="space-y-5">
            {/* Saga Banner Header with Muted Left Border */}
            <div
              className="map-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              style={{
                borderLeftWidth: '4px',
                borderLeftColor: sagaAccentVar,
              }}
            >
              <div className="flex items-center gap-3.5">
                <div
                  className="w-10 h-10 rounded-lg border flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: '#1D1812',
                    borderColor: 'var(--border)',
                  }}
                >
                  <svg
                    className="w-7 h-7"
                    viewBox="0 0 48 48"
                    fill="none"
                    dangerouslySetInnerHTML={{ __html: crest?.symbolPath ?? '' }}
                  />
                </div>
                <div>
                  <div
                    className="text-xs font-semibold uppercase tracking-wider tabular-nums"
                    style={{ color: 'var(--info)' }}
                  >
                    Saga {saga.order} · {saga.seaRegion} · EP {saga.startEpisode}–{saga.endEpisode}
                    {saga.isOngoing ? '+' : ''}
                  </div>
                  <h3
                    className="font-heading text-xl sm:text-2xl font-bold"
                    style={{ color: 'var(--text)' }}
                  >
                    {saga.name}
                  </h3>
                </div>
              </div>
              <p className="text-xs max-w-md" style={{ color: 'var(--text-muted)' }}>
                {saga.subtitle}
              </p>
            </div>

            {/* Vertical Dotted Route Line for Arcs */}
            <div
              className="relative pl-6 sm:pl-8 space-y-5"
              style={{
                borderLeft: '2px dashed var(--border)',
                marginLeft: '0.75rem',
              }}
            >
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
                      className="absolute -left-[31px] sm:-left-[39px] top-5 w-3.5 h-3.5 rounded-full border-2"
                      style={{
                        backgroundColor: arcComplete
                          ? 'var(--success)'
                          : watchedInArc > 0
                            ? 'var(--primary)'
                            : 'var(--surface)',
                        borderColor: arcComplete
                          ? 'var(--success)'
                          : watchedInArc > 0
                            ? 'var(--primary)'
                            : 'var(--info)',
                      }}
                    />

                    {/* Arc Card */}
                    {contentFilter !== 'optional' && (
                      <div
                        className="map-card overflow-hidden transition-all"
                        style={
                          arcComplete
                            ? { borderColor: 'var(--success)' }
                            : undefined
                        }
                      >
                        {arcArtwork && (
                          <div
                            className="relative h-24 sm:h-28 w-full overflow-hidden border-b"
                            style={{
                              backgroundColor: 'var(--surface-2)',
                              borderColor: 'var(--border)',
                            }}
                          >
                            <img
                              src={arcArtwork}
                              alt={arc.name}
                              loading="lazy"
                              className="w-full h-full object-cover opacity-85"
                            />
                            <div
                              className="absolute inset-0"
                              style={{
                                background:
                                  'linear-gradient(to top, rgba(20, 17, 13, 0.45) 0%, transparent 70%)',
                              }}
                            />
                          </div>
                        )}
                        <div className="p-4 sm:p-5 space-y-3 relative">
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => toggleArcExpanded(arc.id)}
                              className="flex items-start gap-2.5 text-left group cursor-pointer min-h-[44px]"
                            >
                              <span
                                className="mt-1"
                                style={{ color: 'var(--text-muted)' }}
                              >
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
                                  className="w-9 h-9 object-contain shrink-0 rounded p-1 border"
                                  style={{
                                    backgroundColor: 'var(--surface-2)',
                                    borderColor: 'var(--border)',
                                  }}
                                />
                              )}
                              <div className="space-y-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <h4
                                    className="text-lg font-bold group-hover:underline"
                                    style={{ color: 'var(--text)' }}
                                  >
                                    {arc.name}
                                  </h4>
                                  <span
                                    className="px-2 py-0.5 rounded-full text-[11px] font-semibold border"
                                    style={{
                                      backgroundColor: badge.bgColor,
                                      color: badge.textColor,
                                      borderColor: badge.borderColor,
                                    }}
                                  >
                                    {badge.label}
                                  </span>
                                  <span
                                    className="text-xs font-bold tabular-nums"
                                    style={{ color: 'var(--info)' }}
                                  >
                                    EP {arc.startEpisode}–{arc.endEpisode}
                                  </span>
                                </div>

                                <div
                                  className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs"
                                  style={{ color: 'var(--text-muted)' }}
                                >
                                  <span className="flex items-center gap-1">
                                    <MapPin className="w-3 h-3" style={{ color: 'var(--info)' }} />
                                    {arc.location}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Users className="w-3 h-3" style={{ color: 'var(--text-muted)' }} />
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
                                className="w-14 h-14 object-contain rounded-lg border p-1"
                                style={{
                                  backgroundColor: 'var(--surface-2)',
                                  borderColor: 'var(--border)',
                                }}
                              />
                              <span
                                className="text-xs font-semibold tabular-nums"
                                style={{ color: 'var(--text-muted)' }}
                              >
                                {watchedInArc}/{arcEpisodes.length} ({arcPct}%)
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  onMarkArc(arc.startEpisode, arc.endEpisode, !arcComplete)
                                }
                                className="min-h-[44px] px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                                style={
                                  arcComplete
                                    ? {
                                        backgroundColor: 'var(--success)',
                                        borderColor: 'var(--success)',
                                        color: 'var(--primary-fg)',
                                      }
                                    : {
                                        backgroundColor: 'var(--surface-2)',
                                        borderColor: 'var(--border)',
                                        color: 'var(--text)',
                                      }
                                }
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                {arcComplete ? 'Completed' : 'Mark Arc'}
                              </button>
                            </div>
                          </div>

                          <p
                            className="text-xs sm:text-sm leading-relaxed pl-6"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            {arc.description}
                          </p>

                          {arc.watchNote && (
                            <div
                              className="ml-6 px-3 py-2 rounded-lg border text-xs"
                              style={{
                                backgroundColor: 'var(--surface-2)',
                                borderColor: 'var(--border)',
                                color: 'var(--text)',
                              }}
                            >
                              <strong style={{ color: 'var(--info)' }}>Navigator’s Note:</strong>{' '}
                              {arc.watchNote}
                            </div>
                          )}

                          {/* Arc Progress Bar */}
                          <div className="pl-6">
                            <div
                              className="h-2 w-full rounded-full border overflow-hidden"
                              style={{
                                backgroundColor: 'var(--surface-2)',
                                borderColor: 'var(--border)',
                              }}
                            >
                              <div
                                className="h-full transition-all duration-300"
                                style={{
                                  width: `${arcPct}%`,
                                  backgroundColor: arcComplete
                                    ? 'var(--success)'
                                    : 'var(--primary)',
                                }}
                              />
                            </div>
                          </div>
                        </div>

                        {/* Expanded Episode List */}
                        {isExpanded && (
                          <div
                            className="border-t p-4 sm:p-5"
                            style={{
                              backgroundColor: 'var(--surface-2)',
                              borderColor: 'var(--border)',
                            }}
                          >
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
                                    className="rounded-lg border p-2.5 flex items-center justify-between gap-2.5 transition-colors"
                                    style={
                                      isWatched
                                        ? {
                                            backgroundColor: 'var(--success-soft)',
                                            borderColor: 'var(--success)',
                                          }
                                        : {
                                            backgroundColor: 'var(--surface)',
                                            borderColor: 'var(--border)',
                                          }
                                    }
                                  >
                                    <button
                                      type="button"
                                      onClick={() => onOpenEpisode(ep)}
                                      className="flex-1 text-left min-w-0 min-h-[44px] flex flex-col justify-center cursor-pointer"
                                    >
                                      <div className="flex items-center gap-1.5">
                                        <span
                                          className="text-xs font-bold tabular-nums"
                                          style={{ color: 'var(--text)' }}
                                        >
                                          EP {ep.number}
                                        </span>
                                        <span
                                          className="px-1.5 py-0.5 rounded-full text-[10px] font-semibold border"
                                          style={{
                                            backgroundColor: epBadge.bgColor,
                                            color: epBadge.textColor,
                                            borderColor: epBadge.borderColor,
                                          }}
                                        >
                                          {epBadge.label}
                                        </span>
                                        {ep.isMilestone && (
                                          <Star
                                            className="w-3 h-3 shrink-0"
                                            style={{
                                              color: 'var(--primary)',
                                              fill: 'var(--primary)',
                                            }}
                                            aria-label="Key Milestone"
                                          />
                                        )}
                                        {protectedEp && (
                                          <EyeOff
                                            className="w-3 h-3 shrink-0"
                                            style={{ color: 'var(--text-muted)' }}
                                            aria-label="Spoiler Protected"
                                          />
                                        )}
                                      </div>
                                      <div
                                        className={`text-xs font-medium truncate mt-1 ${
                                          protectedEp ? 'blur-[4px] select-none' : ''
                                        }`}
                                        style={{
                                          color: protectedEp
                                            ? 'var(--text-muted)'
                                            : 'var(--text)',
                                        }}
                                      >
                                        {ep.title}
                                      </div>
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() => onToggleEpisode(ep.number)}
                                      aria-label={`Mark Episode ${ep.number} as watched`}
                                      className="min-w-[44px] min-h-[44px] rounded-lg border flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                                      style={
                                        isWatched
                                          ? {
                                              backgroundColor: 'var(--success)',
                                              borderColor: 'var(--success)',
                                              color: 'var(--primary-fg)',
                                            }
                                          : {
                                              backgroundColor: 'var(--surface-2)',
                                              borderColor: 'var(--border)',
                                              color: 'var(--text-muted)',
                                            }
                                      }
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
                    )}

                    {/* Inline Movie / Special Placement Nodes */}
                    {arcMovies.map((movie) => {
                      const isWatched = watchedMoviesSet.has(movie.id);
                      return (
                        <div
                          key={movie.id}
                          className="map-card p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                          style={
                            isWatched
                              ? {
                                  backgroundColor: 'var(--success-soft)',
                                  borderColor: 'var(--success)',
                                }
                              : undefined
                          }
                        >
                          <button
                            type="button"
                            onClick={() => onOpenMovie(movie)}
                            className="flex items-start gap-3 text-left cursor-pointer min-h-[44px]"
                          >
                            <div
                              className="w-10 h-10 rounded-lg border flex items-center justify-center shrink-0"
                              style={{
                                backgroundColor: 'var(--info-soft)',
                                borderColor: 'var(--info)',
                              }}
                            >
                              <Film className="w-4 h-4" style={{ color: 'var(--info)' }} />
                            </div>
                            <div className="space-y-0.5">
                              <div className="flex flex-wrap items-center gap-2">
                                <span
                                  className="text-[11px] font-semibold uppercase tracking-wider tabular-nums"
                                  style={{ color: 'var(--info)' }}
                                >
                                  {movie.kind === 'movie'
                                    ? `Film #${movie.number}`
                                    : 'TV Special'}{' '}
                                  · {movie.releaseYear}
                                </span>
                                <span
                                  className="text-[11px] flex items-center gap-1 tabular-nums"
                                  style={{ color: 'var(--text-muted)' }}
                                >
                                  <Clock className="w-3 h-3" />
                                  {movie.runtimeMinutes} min
                                </span>
                                <span
                                  className="px-2 py-0.5 rounded-full border text-[10px] font-semibold tabular-nums"
                                  style={{
                                    backgroundColor: 'var(--surface-2)',
                                    borderColor: 'var(--border)',
                                    color: 'var(--text)',
                                  }}
                                >
                                  Watch after EP {movie.watchAfterEpisode}
                                </span>
                              </div>
                              <div
                                className="text-sm font-bold"
                                style={{ color: 'var(--text)' }}
                              >
                                {movie.title}
                              </div>
                              <p
                                className="text-xs line-clamp-1"
                                style={{ color: 'var(--text-muted)' }}
                              >
                                {movie.placementNote}
                              </p>
                            </div>
                          </button>

                          <button
                            type="button"
                            onClick={() => onToggleMovie(movie.id)}
                            className="min-h-[44px] px-3.5 py-2 rounded-lg border text-xs font-semibold flex items-center gap-1.5 shrink-0 self-start sm:self-center cursor-pointer transition-colors"
                            style={
                              isWatched
                                ? {
                                    backgroundColor: 'var(--success)',
                                    borderColor: 'var(--success)',
                                    color: 'var(--primary-fg)',
                                  }
                                : {
                                    backgroundColor: 'var(--surface-2)',
                                    borderColor: 'var(--border)',
                                    color: 'var(--text)',
                                  }
                            }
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
