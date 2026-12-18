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
    <section
      id="sagas"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t space-y-6"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <div
            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider"
            style={{ color: 'var(--info-text)' }}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Grand Line Chart</span>
          </div>
          <h2
            className="text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ color: 'var(--text)' }}
          >
            Sagas of the Grand Line
          </h2>
          <p className="text-sm max-w-2xl" style={{ color: 'var(--text-muted)' }}>
            Navigate the 11 major story sagas from East Blue to the Final Saga. Select a saga
            to filter the timeline below.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onSelectSaga(null)}
          className={
            selectedSagaId === null
              ? 'btn-primary text-xs self-start sm:self-auto'
              : 'btn-secondary text-xs self-start sm:self-auto'
          }
        >
          Show All 11 Sagas
        </button>
      </div>

      {/* Responsive Grid of Saga Cards */}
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
          const sagaAccentVar = `var(--saga-${saga.order})`;

          return (
            <div
              key={saga.id}
              className="group surface-card surface-hover overflow-hidden flex flex-col justify-between"
              style={{
                borderLeftWidth: '3px',
                borderLeftColor: sagaAccentVar,
                outline: isSelected ? '2px solid var(--info)' : undefined,
              }}
            >
              <button
                type="button"
                onClick={() => {
                  onSelectSaga(isSelected ? null : saga.id);
                  document.getElementById('timeline')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-left cursor-pointer w-full flex-1 flex flex-col"
              >
                {visuals && (
                  <div
                    className="relative h-28 w-full overflow-hidden border-b shrink-0"
                    style={{
                      backgroundColor: 'var(--bg)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <img
                      src={visuals.cover}
                      alt={saga.name}
                      loading="lazy"
                      className="w-full h-full object-cover opacity-90 group-hover:scale-105 group-hover:opacity-100 transition-all duration-300"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(to top, rgba(16, 32, 54, 0.82) 0%, rgba(16, 32, 54, 0.12) 55%, transparent 100%)',
                      }}
                    />
                    <img
                      src={visuals.jolly}
                      alt=""
                      loading="lazy"
                      className="absolute top-2 left-2 w-8 h-8 object-contain rounded p-1 border"
                      style={{
                        backgroundColor: 'rgba(7, 15, 28, 0.85)',
                        borderColor: 'var(--border)',
                      }}
                    />
                    <img
                      src={visuals.character}
                      alt={visuals.characterName}
                      title={visuals.characterName}
                      loading="lazy"
                      className="absolute bottom-0 right-2 h-24 w-20 object-contain object-bottom drop-shadow-lg group-hover:scale-105 transition-transform duration-300"
                    />
                    <span
                      className="absolute top-2 right-2 px-2 py-0.5 rounded-full border text-[10px] font-semibold tabular-nums"
                      style={{
                        backgroundColor: 'rgba(7, 15, 28, 0.88)',
                        borderColor: 'var(--border)',
                        color: 'var(--text)',
                      }}
                    >
                      EP {saga.startEpisode}–{saga.endEpisode}
                      {saga.isOngoing ? '+' : ''}
                    </span>
                  </div>
                )}

                <div className="p-4 space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="w-10 h-10 rounded-lg border flex items-center justify-center shrink-0"
                        style={{
                          backgroundColor: 'var(--surface-2)',
                          borderColor: 'var(--border)',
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
                        <div
                          className="text-[11px] font-semibold uppercase tracking-wider"
                          style={{ color: 'var(--info-text)' }}
                        >
                          Saga {saga.order}
                        </div>
                        <h3
                          className="text-base font-bold truncate"
                          style={{ color: 'var(--text)' }}
                        >
                          {saga.name}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p
                    className="text-xs line-clamp-2 leading-relaxed"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {saga.description}
                  </p>
                </div>
              </button>

              <div
                className="space-y-2 px-4 pb-4 pt-3 border-t"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div
                  className="flex items-center justify-between text-[11px] tabular-nums"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <span className="flex items-center gap-1">
                    <Layers className="w-3 h-3" />
                    {sagaArcs.length} {sagaArcs.length === 1 ? 'Arc' : 'Arcs'}
                  </span>
                  <span
                    className="font-semibold"
                    style={{ color: isComplete ? 'var(--success-text)' : 'var(--text)' }}
                  >
                    {watchedCount}/{relevantEps.length} ({pct}%)
                  </span>
                </div>

                <div
                  className="h-1.5 w-full rounded-full overflow-hidden"
                  style={{ backgroundColor: 'var(--surface-2)' }}
                >
                  <div
                    className="h-full transition-all duration-300"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: isComplete ? 'var(--success)' : 'var(--gold)',
                    }}
                  />
                </div>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <span
                    className="text-[11px] truncate"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {saga.seaRegion}
                  </span>
                  <button
                    type="button"
                    onClick={() => onMarkSaga(saga.startEpisode, saga.endEpisode, !isComplete)}
                    className="min-h-[36px] text-[11px] font-semibold flex items-center gap-1 px-2.5 py-1 rounded-lg border transition-colors cursor-pointer shrink-0 active:scale-[0.98]"
                    style={
                      isComplete
                        ? {
                            backgroundColor: 'var(--success-soft)',
                            borderColor: 'var(--success)',
                            color: 'var(--success-text)',
                          }
                        : {
                            backgroundColor: 'var(--surface-2)',
                            borderColor: 'var(--border)',
                            color: 'var(--text)',
                          }
                    }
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
