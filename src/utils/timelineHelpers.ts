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
        textColor: 'var(--info-text)',
        borderColor: 'var(--info)',
      };
    case 'filler':
      return {
        label: 'Filler',
        bgColor: 'var(--neutral-soft)',
        textColor: 'var(--text-muted)',
        borderColor: 'var(--neutral-border)',
      };
    case 'mixed':
      return {
        label: 'Mixed Canon/Filler',
        bgColor: 'var(--neutral-soft)',
        textColor: 'var(--text)',
        borderColor: 'var(--neutral-border)',
      };
    case 'recap':
      return {
        label: 'Recap',
        bgColor: 'var(--neutral-soft)',
        textColor: 'var(--text-muted)',
        borderColor: 'var(--neutral-border)',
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
