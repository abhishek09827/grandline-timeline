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
      <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm">
        <div className="w-full max-w-lg bg-ocean-navy border-l border-ocean-border h-full overflow-y-auto p-6 flex flex-col justify-between gap-6 shadow-2xl">
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-bright">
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
                className="p-1.5 rounded-lg bg-ocean-panel border border-ocean-border text-slate-300 hover:text-parchment cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-xl bg-ocean-panel/80 border border-ocean-border p-3 flex items-center gap-4">
              <img
                src={movieChar.img}
                alt={movieChar.name}
                className="w-16 h-20 object-contain shrink-0 drop-shadow-md"
              />
              <div className="space-y-1 min-w-0">
                <h3 className="font-display text-xl font-bold text-parchment leading-snug">
                  {movie.title}
                </h3>
                <div className="text-xs text-ocean-sky">
                  Featured: {movieChar.name}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="px-2.5 py-0.5 rounded bg-ocean-panel border border-ocean-border text-ocean-sky">
                  Watch after EP {movie.watchAfterEpisode}
                </span>
                <span className="px-2.5 py-0.5 rounded bg-ocean-panel border border-ocean-border text-slate-300 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {movie.runtimeMinutes} min
                </span>
                <span className="px-2.5 py-0.5 rounded bg-filler/20 border border-filler/40 text-slate-300">
                  {movie.isCanon ? 'Canon Recap' : 'Non-Canon / Optional'}
                </span>
              </div>
            </div>

            <div className="rounded-lg bg-ocean-panel border border-gold/30 p-3.5 text-xs text-parchment space-y-1">
              <div className="font-semibold text-gold-bright">Viewing Placement</div>
              <p className="text-slate-300">{movie.placementNote}</p>
              {saga && arc && (
                <div className="text-slate-400 pt-1">
                  Era: {saga.name} → {arc.name}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Synopsis
              </h4>
              <p className="text-sm text-slate-200 leading-relaxed">{movie.synopsis}</p>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-gold" />
                Featured Characters
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {movie.keyCharacters.map((char) => (
                  <span
                    key={char}
                    className="px-2.5 py-1 rounded-md bg-ocean-panel border border-ocean-border text-xs text-slate-200"
                  >
                    {char}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-ocean-border">
            <button
              type="button"
              onClick={() => onToggleMovie(movie.id)}
              className={`w-full py-3 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                isWatched
                  ? 'bg-canon text-white hover:bg-canon/90'
                  : 'bg-gold text-ocean-deep hover:bg-gold-bright'
              }`}
            >
              <Check className="w-4 h-4" />
              {isWatched ? 'Watched (Click to Unmark)' : 'Mark Film as Watched'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Episode Drawer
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
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm">
      <div className="w-full max-w-lg bg-ocean-navy border-l border-ocean-border h-full overflow-y-auto p-6 flex flex-col justify-between gap-6 shadow-2xl">
        <div className="space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs text-ocean-sky font-medium">
                {saga?.name} → {arc?.name}
              </div>
              <div className="flex items-center gap-2">
                <span className="font-display text-lg font-bold text-gold-bright">
                  Episode {episode.number}
                </span>
                <span
                  className={`px-2 py-0.5 rounded text-[11px] font-medium border ${badge.bgClass} ${badge.textClass} ${badge.borderClass}`}
                >
                  {badge.label}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close episode details"
              className="p-1.5 rounded-lg bg-ocean-panel border border-ocean-border text-slate-300 hover:text-parchment cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {episode.isMilestone && episode.milestoneLabel && !isProtected && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/15 border border-gold/50 text-xs font-semibold text-gold-bright">
              <Star className="w-3.5 h-3.5 fill-gold-bright" />
              Milestone: {episode.milestoneLabel}
            </div>
          )}

          {isProtected ? (
            <div className="rounded-xl bg-ocean-panel border border-ocean-border p-5 text-center space-y-3">
              <EyeOff className="w-8 h-8 text-slate-400 mx-auto" />
              <div className="font-display text-base font-bold text-parchment">
                Spoiler Shield Active
              </div>
              <p className="text-xs text-slate-400">
                Episode {episode.number} is ahead of your current progress (EP{' '}
                {highestWatchedEpisode}). Its title and synopsis are hidden to prevent spoilers.
              </p>
              <button
                type="button"
                onClick={() => setManualReveal(true)}
                className="px-4 py-2 rounded-lg bg-ocean-deep border border-gold/50 text-xs font-semibold text-gold-bright hover:bg-ocean-border inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                Reveal Episode Details
              </button>
            </div>
          ) : (
            <>
              <div className="rounded-xl bg-ocean-panel/80 border border-ocean-border p-3 flex items-center gap-4">
                <img
                  src={epChar.img}
                  alt={epChar.name}
                  className="w-16 h-20 object-contain shrink-0 drop-shadow-md"
                />
                <div className="space-y-1 min-w-0">
                  <h3 className="font-display text-xl font-bold text-parchment leading-snug">
                    {episode.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin className="w-3.5 h-3.5 text-ocean-sky shrink-0" />
                    <span className="truncate">{episode.location}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Synopsis
                </h4>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {episode.synopsis}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-gold" />
                  Key Characters
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {episode.characters.map((char) => (
                    <span
                      key={char}
                      className="px-2.5 py-1 rounded-md bg-ocean-panel border border-ocean-border text-xs text-slate-200"
                    >
                      {char}
                    </span>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        <div className="space-y-3 pt-4 border-t border-ocean-border">
          <button
            type="button"
            onClick={() => onToggleEpisode(episode.number)}
            className={`w-full py-3 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer ${
              isWatched
                ? 'bg-canon text-white hover:bg-canon/90'
                : 'bg-gold text-ocean-deep hover:bg-gold-bright'
            }`}
          >
            <Check className="w-4 h-4" />
            {isWatched ? 'Watched (Click to Unmark)' : `Mark Episode ${episode.number} Watched`}
          </button>

          {!isWatched && episode.number > 1 && (
            <button
              type="button"
              onClick={() => onMarkUpToEpisode(episode.number)}
              className="w-full py-2.5 rounded-lg bg-ocean-panel hover:bg-ocean-border border border-ocean-border text-xs font-medium text-slate-200 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <CheckCheck className="w-4 h-4 text-ocean-sky" />
              Catch Up: Mark All Watched Up to EP {episode.number}
            </button>
          )}

          <div className="flex items-center justify-between gap-3 pt-1">
            <button
              type="button"
              disabled={!prevEp}
              onClick={() => prevEp && onSelectEpisode(prevEp)}
              className="flex-1 py-2 rounded-lg bg-ocean-deep border border-ocean-border text-xs font-medium text-slate-300 hover:border-ocean-sky disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-1 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              {prevEp ? `EP ${prevEp.number}` : 'Start'}
            </button>
            <button
              type="button"
              disabled={!nextEp}
              onClick={() => nextEp && onSelectEpisode(nextEp)}
              className="flex-1 py-2 rounded-lg bg-ocean-deep border border-ocean-border text-xs font-medium text-slate-300 hover:border-ocean-sky disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-1 cursor-pointer"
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
