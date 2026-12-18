import {
  Check,
  CheckCheck,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  EyeOff,
  Film,
  MapPin,
  Star,
  Users,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { ARCS } from '../data/arcs';
import { EPISODES } from '../data/episodes';
import { SAGAS } from '../data/sagas';
import { resolveCharacterRender } from '../data/visualAssets';
import type { Episode, MovieSpecial } from '../types/timeline';
import {
  getTypeBadgeStyle,
  isEpisodeSpoilerProtected,
} from '../utils/timelineHelpers';

interface EpisodeDrawerProps {
  episode: Episode | null;
  movie: MovieSpecial | null;
  watchedSet: Set<number>;
  watchedMoviesSet: Set<string>;
  spoilerProtection: boolean;
  highestWatchedEpisode: number;
  onClose: () => void;
  onSelectEpisode: (ep: Episode) => void;
  onToggleEpisode: (epNum: number) => void;
  onMarkUpToEpisode: (epNum: number) => void;
  onToggleMovie: (movieId: string) => void;
}

export function EpisodeDrawer({
  episode,
  movie,
  watchedSet,
  watchedMoviesSet,
  spoilerProtection,
  highestWatchedEpisode,
  onClose,
  onSelectEpisode,
  onToggleEpisode,
  onMarkUpToEpisode,
  onToggleMovie,
}: EpisodeDrawerProps) {
  const [manualReveal, setManualReveal] = useState(false);

  useEffect(() => {
    setManualReveal(false);
  }, [episode?.number, movie?.id]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  if (!episode && !movie) return null;

  if (movie) {
    const saga = SAGAS.find((s) => s.id === movie.sagaId);
    const arc = ARCS.find((a) => a.id === movie.arcId);
    const isWatched = watchedMoviesSet.has(movie.id);
    const movieChar = resolveCharacterRender(
      movie.keyCharacters,
      movie.arcId,
      movie.sagaId
    );

    return (
      <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm">
        <div
          className="w-full max-w-lg h-full overflow-y-auto p-6 flex flex-col justify-between gap-6 border-l shadow-2xl"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
            color: 'var(--text)',
          }}
        >
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div
                className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider tabular-nums"
                style={{ color: 'var(--info)' }}
              >
                <Film className="w-4 h-4" />
                <span>
                  {movie.kind === 'movie' ? `Theatrical Film #${movie.number}` : 'TV Special'} ·{' '}
                  {movie.releaseYear}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close details"
                className="min-w-[44px] min-h-[44px] rounded-lg border flex items-center justify-center cursor-pointer hover:bg-[var(--surface-2)]"
                style={{
                  backgroundColor: 'var(--surface-2)',
                  borderColor: 'var(--border)',
                  color: 'var(--text)',
                }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="map-card-nested p-3.5 flex items-center gap-4">
              <img
                src={movieChar.img}
                alt={movieChar.name}
                className="w-16 h-20 object-contain shrink-0 drop-shadow-sm"
              />
              <div className="space-y-1 min-w-0">
                <h3
                  className="font-heading text-xl font-bold leading-snug"
                  style={{ color: 'var(--text)' }}
                >
                  {movie.title}
                </h3>
                <div className="text-xs font-medium" style={{ color: 'var(--info)' }}>
                  Featured: {movieChar.name}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span
                className="px-2.5 py-1 rounded-full border font-semibold tabular-nums"
                style={{
                  backgroundColor: 'var(--info-soft)',
                  borderColor: 'var(--info)',
                  color: 'var(--info)',
                }}
              >
                Watch after EP {movie.watchAfterEpisode}
              </span>
              <span
                className="px-2.5 py-1 rounded-full border flex items-center gap-1 tabular-nums"
                style={{
                  backgroundColor: 'var(--surface-2)',
                  borderColor: 'var(--border)',
                  color: 'var(--text-muted)',
                }}
              >
                <Clock className="w-3 h-3" />
                {movie.runtimeMinutes} min
              </span>
              <span
                className="px-2.5 py-1 rounded-full border"
                style={{
                  backgroundColor: 'var(--surface-2)',
                  borderColor: 'var(--border)',
                  color: 'var(--text-muted)',
                }}
              >
                {movie.isCanon ? 'Canon Recap' : 'Non-Canon / Optional'}
              </span>
            </div>

            <div className="map-card-nested p-3.5 text-xs space-y-1">
              <div className="font-semibold" style={{ color: 'var(--info)' }}>
                Viewing Placement
              </div>
              <p style={{ color: 'var(--text)' }}>{movie.placementNote}</p>
              {saga && arc && (
                <div className="pt-1" style={{ color: 'var(--text-muted)' }}>
                  Era: {saga.name} → {arc.name}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <h4
                className="text-xs font-bold uppercase tracking-wider"
                style={{ color: 'var(--text-muted)' }}
              >
                Synopsis
              </h4>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text)' }}>
                {movie.synopsis}
              </p>
            </div>

            <div className="space-y-2">
              <h4
                className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
                style={{ color: 'var(--text-muted)' }}
              >
                <Users className="w-3.5 h-3.5" style={{ color: 'var(--info)' }} />
                Featured Characters
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {movie.keyCharacters.map((char) => (
                  <span
                    key={char}
                    className="px-2.5 py-1 rounded-md border text-xs"
                    style={{
                      backgroundColor: 'var(--surface-2)',
                      borderColor: 'var(--border)',
                      color: 'var(--text)',
                    }}
                  >
                    {char}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
            <button
              type="button"
              onClick={() => onToggleMovie(movie.id)}
              className="w-full min-h-[44px] py-3 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition-opacity hover:opacity-90 cursor-pointer"
              style={
                isWatched
                  ? {
                      backgroundColor: 'var(--success)',
                      color: 'var(--primary-fg)',
                    }
                  : {
                      backgroundColor: 'var(--primary)',
                      color: 'var(--primary-fg)',
                    }
              }
            >
              <Check className="w-4 h-4" />
              {isWatched ? 'Watched (Click to Unmark)' : 'Mark Film as Watched'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!episode) return null;
  const saga = SAGAS.find((s) => s.id === episode.sagaId);
  const arc = ARCS.find((a) => a.id === episode.arcId);
  const isWatched = watchedSet.has(episode.number);
  const isProtected =
    !manualReveal &&
    isEpisodeSpoilerProtected(
      episode,
      spoilerProtection,
      watchedSet,
      highestWatchedEpisode
    );
  const badge = getTypeBadgeStyle(episode.type);
  const prevEp = episode.number > 1 ? EPISODES[episode.number - 2] : null;
  const nextEp =
    episode.number < EPISODES.length ? EPISODES[episode.number] : null;
  const epChar = resolveCharacterRender(
    episode.characters,
    episode.arcId,
    episode.sagaId
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm">
      <div
        className="w-full max-w-lg h-full overflow-y-auto p-6 flex flex-col justify-between gap-6 border-l shadow-2xl"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border)',
          color: 'var(--text)',
        }}
      >
        <div className="space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-semibold" style={{ color: 'var(--info)' }}>
                {saga?.name} → {arc?.name}
              </div>
              <div className="flex items-center gap-2">
                <span
                  className="text-lg font-bold tabular-nums"
                  style={{ color: 'var(--text)' }}
                >
                  Episode {episode.number}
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
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close episode details"
              className="min-w-[44px] min-h-[44px] rounded-lg border flex items-center justify-center cursor-pointer hover:bg-[var(--surface-2)]"
              style={{
                backgroundColor: 'var(--surface-2)',
                borderColor: 'var(--border)',
                color: 'var(--text)',
              }}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {episode.isMilestone && episode.milestoneLabel && !isProtected && (
            <div
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold"
              style={{
                backgroundColor: 'var(--surface-2)',
                borderColor: 'var(--primary)',
                color: 'var(--primary)',
              }}
            >
              <Star className="w-3.5 h-3.5 fill-current" />
              Milestone: {episode.milestoneLabel}
            </div>
          )}

          {isProtected ? (
            <div className="map-card-nested p-5 text-center space-y-3">
              <EyeOff className="w-8 h-8 mx-auto" style={{ color: 'var(--text-muted)' }} />
              <div className="text-base font-bold" style={{ color: 'var(--text)' }}>
                Spoiler Shield Active
              </div>
              <p className="text-xs tabular-nums" style={{ color: 'var(--text-muted)' }}>
                Episode {episode.number} is ahead of your current progress (EP{' '}
                {highestWatchedEpisode}). Its title and synopsis are hidden to prevent spoilers.
              </p>
              <button
                type="button"
                onClick={() => setManualReveal(true)}
                className="min-h-[44px] px-4 py-2 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer hover:bg-[var(--surface)]"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--info)',
                  color: 'var(--info)',
                }}
              >
                <Eye className="w-3.5 h-3.5" />
                Reveal Episode Details
              </button>
            </div>
          ) : (
            <>
              <div className="map-card-nested p-3.5 flex items-center gap-4">
                <img
                  src={epChar.img}
                  alt={epChar.name}
                  className="w-16 h-20 object-contain shrink-0 drop-shadow-sm"
                />
                <div className="space-y-1 min-w-0">
                  <h3
                    className="font-heading text-xl font-bold leading-snug"
                    style={{ color: 'var(--text)' }}
                  >
                    {episode.title}
                  </h3>
                  <div
                    className="flex items-center gap-1.5 text-xs"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--info)' }} />
                    <span className="truncate">{episode.location}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h4
                  className="text-xs font-bold uppercase tracking-wider"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Synopsis
                </h4>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text)' }}>
                  {episode.synopsis}
                </p>
              </div>

              <div className="space-y-2">
                <h4
                  className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <Users className="w-3.5 h-3.5" style={{ color: 'var(--info)' }} />
                  Key Characters
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {episode.characters.map((char) => (
                    <span
                      key={char}
                      className="px-2.5 py-1 rounded-md border text-xs"
                      style={{
                        backgroundColor: 'var(--surface-2)',
                        borderColor: 'var(--border)',
                        color: 'var(--text)',
                      }}
                    >
                      {char}
                    </span>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        <div className="space-y-3 pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
          <button
            type="button"
            onClick={() => onToggleEpisode(episode.number)}
            className="w-full min-h-[44px] py-3 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition-opacity hover:opacity-90 cursor-pointer"
            style={
              isWatched
                ? {
                    backgroundColor: 'var(--success)',
                    color: 'var(--primary-fg)',
                  }
                : {
                    backgroundColor: 'var(--primary)',
                    color: 'var(--primary-fg)',
                  }
            }
          >
            <Check className="w-4 h-4" />
            {isWatched ? 'Watched (Click to Unmark)' : `Mark Episode ${episode.number} Watched`}
          </button>

          {!isWatched && episode.number > 1 && (
            <button
              type="button"
              onClick={() => onMarkUpToEpisode(episode.number)}
              className="w-full min-h-[44px] py-2.5 rounded-lg border text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer hover:bg-[var(--surface-2)] tabular-nums"
              style={{
                backgroundColor: 'var(--surface-2)',
                borderColor: 'var(--border)',
                color: 'var(--text)',
              }}
            >
              <CheckCheck className="w-4 h-4" style={{ color: 'var(--success)' }} />
              Catch Up: Mark All Watched Up to EP {episode.number}
            </button>
          )}

          <div className="flex items-center justify-between gap-3 pt-1">
            <button
              type="button"
              disabled={!prevEp}
              onClick={() => prevEp && onSelectEpisode(prevEp)}
              className="flex-1 min-h-[44px] py-2 rounded-lg border text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-1 cursor-pointer tabular-nums"
              style={{
                backgroundColor: 'var(--surface-2)',
                borderColor: 'var(--border)',
                color: 'var(--text)',
              }}
            >
              <ChevronLeft className="w-4 h-4" />
              {prevEp ? `EP ${prevEp.number}` : 'Start'}
            </button>
            <button
              type="button"
              disabled={!nextEp}
              onClick={() => nextEp && onSelectEpisode(nextEp)}
              className="flex-1 min-h-[44px] py-2 rounded-lg border text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-1 cursor-pointer tabular-nums"
              style={{
                backgroundColor: 'var(--surface-2)',
                borderColor: 'var(--border)',
                color: 'var(--text)',
              }}
            >
              {nextEp ? `EP ${nextEp.number}` : 'Latest'}
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
