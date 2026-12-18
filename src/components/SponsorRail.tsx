import { Sparkles } from 'lucide-react';

interface SponsorRailProps {
  side: 'left' | 'right';
}

const SLOTS = [1, 2, 3];

export function SponsorRail({ side }: SponsorRailProps) {
  return (
    <aside
      aria-label={`${side === 'left' ? 'Left' : 'Right'} sponsor placements`}
      className="hidden xl:flex flex-col gap-4 w-36 2xl:w-44 shrink-0 pt-12 sticky top-20 self-start"
    >
      <div
        className="text-[10px] font-semibold uppercase tracking-widest text-center"
        style={{ color: 'var(--text-muted)' }}
      >
        Sponsors
      </div>

      {SLOTS.map((slot) => (
        <div
          key={`${side}-${slot}`}
          className="h-44 rounded-xl border border-dashed p-3 flex flex-col items-center justify-center text-center gap-2 transition-colors hover:border-[var(--info)]"
          style={{
            backgroundColor: 'var(--surface-1)',
            borderColor: 'var(--border)',
          }}
        >
          <div
            className="w-8 h-8 rounded-full border flex items-center justify-center"
            style={{
              backgroundColor: 'var(--surface-2)',
              borderColor: 'var(--border)',
            }}
          >
            <Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--gold)' }} />
          </div>
          <div
            className="text-[11px] font-semibold"
            style={{ color: 'var(--text)' }}
          >
            Sponsor Spot
          </div>
          <div
            className="text-[10px] leading-snug"
            style={{ color: 'var(--text-muted)' }}
          >
            Available Placement
          </div>
        </div>
      ))}
    </aside>
  );
}
