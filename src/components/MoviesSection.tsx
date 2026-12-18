import { Check, Clock, Film } from 'lucide-react';
import { useState } from 'react';
import { MOVIES_AND_SPECIALS } from '../data/movies';
import { resolveCharacterRender } from '../data/visualAssets';
import type { MovieSpecial } from '../types/timeline';

interface MoviesSectionProps {
  watchedMoviesSet: Set<string>;
  onToggleMovie: (movieId: string) => void;
  onOpenMovie: (movie: MovieSpecial) => void;
}

export function MoviesSection({
  watchedMoviesSet,
  onToggleMovie,
  onOpenMovie,
}: MoviesSectionProps) {
  const [kindFilter, setKindFilter] = useState<'all' | 'movie' | 'special'>('all');

  const items = MOVIES_AND_SPECIALS.filter(
    (m) => kindFilter === 'all' || m.kind === kindFilter
  ).sort((a, b) => a.watchAfterEpisode - b.watchAfterEpisode);

  return (
    <section
      id="movies-specials"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t space-y-6"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <div
            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider"
            style={{ color: 'var(--info-text)' }}
          >
            <Film className="w-3.5 h-3.5" />
            <span>Optional Voyages</span>
          </div>
          <h2
            className="text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ color: 'var(--text)' }}
          >
            Movies &amp; TV Specials Placement Guide
          </h2>
          <p className="text-sm max-w-2xl" style={{ color: 'var(--text-muted)' }}>
            All 15 One Piece theatrical films and key specials, ordered chronologically by
            their recommended episode placement so you never spoil your main watchthrough.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          {(['all', 'movie', 'special'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setKindFilter(k)}
              className={
                kindFilter === k
                  ? 'btn-primary text-xs capitalize'
                  : 'btn-secondary text-xs capitalize'
              }
            >
              {k === 'all' ? 'All' : k === 'movie' ? 'Movies (15)' : 'Specials'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => {
          const isWatched = watchedMoviesSet.has(item.id);
          const charVisual = resolveCharacterRender(
            item.keyCharacters,
            item.arcId,
            item.sagaId
          );
          return (
            <div
              key={item.id}
              className="surface-card surface-hover p-4 flex flex-col justify-between gap-4"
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
                onClick={() => onOpenMovie(item)}
                className="text-left space-y-2.5 cursor-pointer flex-1 flex flex-col justify-between w-full"
              >
                <div className="space-y-2.5 w-full">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span
                      className="font-semibold uppercase tracking-wider tabular-nums"
                      style={{ color: 'var(--info-text)' }}
                    >
                      {item.kind === 'movie' ? `Film #${item.number}` : 'TV Special'} ·{' '}
                      {item.releaseYear}
                    </span>
                    <span
                      className="px-2 py-0.5 rounded-full border font-semibold tabular-nums"
                      style={{
                        backgroundColor: 'var(--surface-2)',
                        borderColor: 'var(--border)',
                        color: 'var(--text)',
                      }}
                    >
                      After EP {item.watchAfterEpisode}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <img
                      src={charVisual.img}
                      alt={charVisual.name}
                      loading="lazy"
                      className="w-12 h-14 object-contain rounded-lg border p-0.5 shrink-0"
                      style={{
                        backgroundColor: 'var(--surface-2)',
                        borderColor: 'var(--border)',
                      }}
                    />
                    <h3
                      className="text-base font-bold leading-snug"
                      style={{ color: 'var(--text)' }}
                    >
                      {item.title}
                    </h3>
                  </div>

                  <p
                    className="text-xs line-clamp-2 leading-relaxed"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {item.synopsis}
                  </p>
                </div>

                <div
                  className="surface-nested px-2.5 py-1.5 text-[11px] w-full"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {item.placementNote}
                </div>
              </button>

              <div
                className="flex items-center justify-between pt-3 border-t"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <span
                  className="text-xs flex items-center gap-1 tabular-nums"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <Clock className="w-3.5 h-3.5" />
                  {item.runtimeMinutes} min
                </span>

                <button
                  type="button"
                  onClick={() => onToggleMovie(item.id)}
                  className="min-h-[44px] px-3.5 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer active:scale-[0.98]"
                  style={
                    isWatched
                      ? {
                          backgroundColor: 'var(--success)',
                          borderColor: 'var(--success)',
                          color: 'var(--gold-fg)',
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
            </div>
          );
        })}
      </div>
    </section>
  );
}
