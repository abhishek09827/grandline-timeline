import { CheckCircle2, Compass, Layers } from 'lucide-react';
import { ARCS } from '../data/arcs';
import { SAGA_CRESTS } from '../data/crests';
import { EPISODES } from '../data/episodes';
import { SAGAS } from '../data/sagas';
import { SAGA_DRIVE_VISUALS } from '../data/visualAssets';

interface SagaNavigatorProps {
  selectedSagaId: string | null;
  onSelectSaga: (sagaId: string | null) => void;
  watchedSet: Set<number>;
  canonOnlyMode: boolean;
  onMarkSaga: (startEp: number, endEp: number, markWatched: boolean) => void;
}

export function SagaNavigator({
  selectedSagaId,
  onSelectSaga,
  watchedSet,
  canonOnlyMode,
  onMarkSaga,
}: SagaNavigatorProps) {
  return (
    <section id="sagas" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold">
            <Compass className="w-4 h-4" />
            <span>Grand Line Chart</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-parchment">
            Sagas of the Grand Line
          </h2>
          <p className="text-sm text-slate-400 max-w-2xl">
            Navigate the 11 major story sagas from East Blue to the Final Saga. Select a saga
            to filter the timeline below.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onSelectSaga(null)}
          className={`self-start sm:self-auto px-3.5 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
            selectedSagaId === null
              ? 'bg-gold text-ocean-deep border-gold shadow-md'
              : 'bg-ocean-panel text-slate-300 border-ocean-border hover:border-gold/50'
          }`}
        >
          Show All 11 Sagas
        </button>
      </div>

      {/* Horizontal / Responsive Grid of Saga Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {SAGAS.map((saga) => {
          const sagaArcs = ARCS.filter((a) => a.sagaId === saga.id);
          const relevantEps = EPISODES.filter(
            (e) =>
              e.sagaId === saga.id &&
              (!canonOnlyMode || (e.type !== 'filler' && e.type !== 'recap'))
          );
          const watchedCount = relevantEps.filter((e) => watchedSet.has(e.number)).length;
          const pct =
            relevantEps.length > 0
              ? Math.round((watchedCount / relevantEps.length) * 100)
              : 0;
          const isComplete = relevantEps.length > 0 && watchedCount === relevantEps.length;
          const isSelected = selectedSagaId === saga.id;
          const crest = SAGA_CRESTS[saga.crestId];
          const visuals = SAGA_DRIVE_VISUALS[saga.id];

          return (
            <div
              key={saga.id}
              className={`group rounded-xl border overflow-hidden transition-all flex flex-col justify-between ${
                isSelected
                  ? 'bg-ocean-panel border-gold gold-glow -translate-y-0.5'
                  : 'bg-ocean-navy/85 border-ocean-border hover:border-ocean-sky/60 hover:bg-ocean-panel/80 hover:-translate-y-0.5'
              }`}
            >
              <button
                type="button"
                onClick={() => {
                  onSelectSaga(isSelected ? null : saga.id);
                  document.getElementById('timeline')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-left cursor-pointer"
              >
                {visuals && (
                  <div className="relative h-28 w-full overflow-hidden bg-ocean-deep">
                    <img
                      src={visuals.cover}
                      alt={saga.name}
                      loading="lazy"
                      className="w-full h-full object-cover opacity-75 group-hover:scale-105 group-hover:opacity-90 transition-all duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ocean-navy via-ocean-navy/35 to-transparent" />
                    <img
                      src={visuals.jolly}
                      alt=""
                      loading="lazy"
                      className="absolute top-2 left-2 w-8 h-8 object-contain rounded bg-ocean-deep/75 p-1 border border-ocean-border"
                    />
                    <img
                      src={visuals.character}
                      alt={visuals.characterName}
                      title={visuals.characterName}
                      loading="lazy"
                      className="absolute bottom-0 right-2 h-24 w-20 object-contain object-bottom drop-shadow-lg group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-ocean-deep/85 border border-ocean-border text-[10px] font-semibold text-gold-bright">
                      EP {saga.startEpisode}–{saga.endEpisode}
                      {saga.isOngoing ? '+' : ''}
                    </span>
                  </div>
                )}

                <div className="p-4 space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="w-10 h-10 rounded-lg bg-ocean-deep border border-ocean-border flex items-center justify-center shrink-0"
                        style={{
                          boxShadow: isSelected ? `0 0 16px ${saga.accentColor}33` : undefined,
                        }}
                      >
                        <svg
                          className="w-7 h-7"
                          viewBox="0 0 48 48"
                          fill="none"
                          dangerouslySetInnerHTML={{
                            __html: crest?.symbolPath ?? '',
                          }}
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-ocean-sky">
                          Saga {saga.order}
                        </div>
                        <h3 className="font-display text-base font-bold text-parchment truncate group-hover:text-gold-bright transition-colors">
                          {saga.name}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                    {saga.description}
                  </p>
                </div>
              </button>

              <div className="space-y-2 px-4 pb-4 pt-2 border-t border-ocean-border/60">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span className="flex items-center gap-1">
                    <Layers className="w-3 h-3 text-slate-500" />
                    {sagaArcs.length} {sagaArcs.length === 1 ? 'Arc' : 'Arcs'}
                  </span>
                  <span className={isComplete ? 'text-emerald-300 font-semibold' : 'text-gold-bright font-semibold'}>
                    {watchedCount}/{relevantEps.length} ({pct}%)
                  </span>
                </div>

                <div className="h-1.5 w-full rounded-full bg-ocean-deep overflow-hidden">
                  <div
                    className="h-full transition-all duration-300"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: isComplete ? '#2e7d5b' : saga.accentColor,
                    }}
                  />
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-slate-500 truncate">{saga.seaRegion}</span>
                  <button
                    type="button"
                    onClick={() => onMarkSaga(saga.startEpisode, saga.endEpisode, !isComplete)}
                    className={`text-[11px] font-medium flex items-center gap-1 px-2 py-0.5 rounded border transition-colors cursor-pointer ${
                      isComplete
                        ? 'bg-canon/20 border-canon/50 text-emerald-300 hover:bg-canon/30'
                        : 'bg-ocean-deep border-ocean-border text-slate-300 hover:border-gold/60 hover:text-gold-bright'
                    }`}
                  >
                    <CheckCircle2 className="w-3 h-3" />
                    {isComplete ? 'Completed' : 'Mark Saga'}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
