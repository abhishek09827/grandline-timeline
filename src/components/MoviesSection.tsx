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
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-ocean-border/70 space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold">
            <Film className="w-4 h-4" />
            <span>Optional Voyages</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-parchment">
            Movies &amp; TV Specials Placement Guide
          </h2>
          <p className="text-sm text-slate-400 max-w-2xl">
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
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border capitalize transition-colors cursor-pointer ${
                kindFilter === k
                  ? 'bg-gold text-ocean-deep border-gold'
                  : 'bg-ocean-panel text-slate-300 border-ocean-border hover:border-gold/50'
              }`}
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
              className={`rounded-xl border p-4 flex flex-col justify-between gap-4 transition-all ${
                isWatched
                  ? 'bg-canon/15 border-canon/50'
                  : 'bg-ocean-panel/85 border-ocean-border hover:border-gold/50'
              }`}
            >
              <button
                type="button"
                onClick={() => onOpenMovie(item)}
                className="text-left space-y-2.5 cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-gold-bright uppercase tracking-wider">
                    {item.kind === 'movie' ? `Film #${item.number}` : 'TV Special'} ·{' '}
                    {item.releaseYear}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-ocean-deep border border-ocean-border text-ocean-sky font-medium">
                    After EP {item.watchAfterEpisode}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <img
                    src={charVisual.img}
                    alt={charVisual.name}
                    loading="lazy"
                    className="w-12 h-14 object-contain rounded-lg bg-ocean-deep/75 border border-ocean-border p-0.5 shrink-0"
                  />
                  <h3 className="font-display text-base font-bold text-parchment hover:text-gold-bright transition-colors">
                    {item.title}
                  </h3>
                </div>

                <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                  {item.synopsis}
                </p>

                <div className="text-[11px] text-amber-200/90 bg-ocean-deep/70 border border-ocean-border rounded px-2.5 py-1.5">
                  {item.placementNote}
                </div>
              </button>

              <div className="flex items-center justify-between pt-2 border-t border-ocean-border/60">
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {item.runtimeMinutes} min
                </span>

                <button
                  type="button"
                  onClick={() => onToggleMovie(item.id)}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer ${
                    isWatched
                      ? 'bg-canon/25 border-canon/60 text-emerald-200'
                      : 'bg-ocean-deep border-ocean-border text-slate-200 hover:border-gold/60'
                  }`}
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
