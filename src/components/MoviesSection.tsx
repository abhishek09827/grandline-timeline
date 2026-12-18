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
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6"
    >
      <div className="map-divider pb-6" />

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div
            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider"
            style={{ color: 'var(--info)' }}
          >
            <Film className="w-3.5 h-3.5" />
            <span>Optional Voyages</span>
          </div>
          <h2
            className="font-heading text-2xl sm:text-3xl font-bold"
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
              className="min-h-[44px] px-3.5 py-1.5 rounded-lg text-xs font-semibold border capitalize transition-colors cursor-pointer"
              style={
                kindFilter === k
                  ? {
                      backgroundColor: 'var(--primary)',
                      borderColor: 'var(--primary)',
                      color: 'var(--primary-fg)',
                    }
                  : {
                      backgroundColor: 'var(--surface)',
                      borderColor: 'var(--border)',
                      color: 'var(--text)',
                    }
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
              className="map-card p-4 flex flex-col justify-between gap-4 transition-all"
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
                className="text-left space-y-2.5 cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span
                    className="font-semibold uppercase tracking-wider tabular-nums"
                    style={{ color: 'var(--info)' }}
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

                <div
                  className="text-[11px] border rounded-lg px-2.5 py-1.5"
                  style={{
                    backgroundColor: 'var(--surface-2)',
                    borderColor: 'var(--border)',
                    color: 'var(--text)',
                  }}
                >
                  {item.placementNote}
                </div>
              </button>

              <div
                className="flex items-center justify-between pt-3 border-t"
                style={{ borderColor: 'var(--border)' }}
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
                  className="min-h-[44px] px-3.5 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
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
            </div>
          );
        })}
      </div>
    </section>
  );
}
