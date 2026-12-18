import type { ContentType, Episode } from '../types/timeline';

export function getTypeBadgeStyle(type: ContentType): {
  label: string;
  bgClass: string;
  textClass: string;
  borderClass: string;
} {
  switch (type) {
    case 'canon':
      return {
        label: 'Canon',
        bgClass: 'bg-canon/20',
        textClass: 'text-emerald-300',
        borderClass: 'border-canon/50',
      };
    case 'filler':
      return {
        label: 'Filler',
        bgClass: 'bg-filler/20',
        textClass: 'text-slate-300',
        borderClass: 'border-filler/50',
      };
    case 'mixed':
      return {
        label: 'Mixed Canon/Filler',
        bgClass: 'bg-mixed/20',
        textClass: 'text-amber-300',
        borderClass: 'border-mixed/50',
      };
    case 'recap':
      return {
        label: 'Recap',
        bgClass: 'bg-slate-700/40',
        textClass: 'text-slate-300',
        borderClass: 'border-slate-500/40',
      };
  }
}

export function isEpisodeSpoilerProtected(
  ep: Episode,
  spoilerProtection: boolean,
  watchedSet: Set<number>,
  highestWatchedEpisode: number
): boolean {
  if (!spoilerProtection) return false;
  if (watchedSet.has(ep.number)) return false;
  // Allow viewing the immediate next unwatched episode without hiding it,
  // or episodes <= highestWatchedEpisode + 1
  return ep.number > highestWatchedEpisode + 1;
}
