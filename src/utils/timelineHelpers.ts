import type { ContentType, Episode } from '../types/timeline';

export function getTypeBadgeStyle(type: ContentType): {
  label: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
} {
  switch (type) {
    case 'canon':
      return {
        label: 'Canon',
        bgColor: 'var(--info-soft)',
        textColor: 'var(--info)',
        borderColor: 'var(--info)',
      };
    case 'filler':
      return {
        label: 'Filler',
        bgColor: 'var(--surface-2)',
        textColor: 'var(--text-muted)',
        borderColor: 'var(--border)',
      };
    case 'mixed':
      return {
        label: 'Mixed Canon/Filler',
        bgColor: 'var(--gold-soft)',
        textColor: 'var(--text)',
        borderColor: 'var(--gold)',
      };
    case 'recap':
      return {
        label: 'Recap',
        bgColor: 'var(--surface-2)',
        textColor: 'var(--text-muted)',
        borderColor: 'var(--border)',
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
  return ep.number > highestWatchedEpisode + 1;
}
