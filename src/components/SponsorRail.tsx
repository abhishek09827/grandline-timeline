import { Sparkles } from 'lucide-react';

interface SponsorRailProps {
  side: 'left' | 'right';
}

const SLOTS = [1, 2, 3];

export function SponsorRail({ side }: SponsorRailProps) {
  return (
    <aside
      aria-label={`${side === 'left' ? 'Left' : 'Right'} sponsor placements`}
      className="hidden xl:flex flex-col gap-4 w-36 2xl:w-44 shrink-0 pt-10 sticky top-20 self-start"
    >
      <div className="text-[10px] font-semibold uppercase tracking-widest text-slate-500 text-center">
        Sponsors
      </div>

      {SLOTS.map((slot) => (
        <div
          key={`${side}-${slot}`}
          className="h-44 rounded-xl border border-dashed border-ocean-border/90 bg-ocean-navy/50 hover:border-gold/50 transition-colors p-3 flex flex-col items-center justify-center text-center gap-2"
        >
          <div className="w-8 h-8 rounded-full bg-ocean-deep/80 border border-ocean-border flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-gold/60" />
          </div>
          <div className="font-display text-[11px] font-semibold text-slate-400">
            Sponsor Spot
          </div>
          <div className="text-[10px] text-slate-500 leading-snug">
            Available Placement
          </div>
        </div>
      ))}
    </aside>
  );
}
