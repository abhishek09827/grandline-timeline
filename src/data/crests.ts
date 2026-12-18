export interface SagaCrest {
  id: string;
  color: string;
  symbolPath: string;
}

export const SAGA_CRESTS: Record<string, SagaCrest> = {
  'crest-east-blue': {
    id: 'crest-east-blue',
    color: '#38bdf8',
    symbolPath:
      '<path d="M24 14v18m-6-6h12m-9 6c0 4 12 4 12 0" stroke="#f3e5ab" stroke-width="2.5" stroke-linecap="round"/><circle cx="24" cy="12" r="2.5" fill="#f5c542"/>',
  },
  'crest-alabasta': {
    id: 'crest-alabasta',
    color: '#f5c542',
    symbolPath:
      '<circle cx="24" cy="24" r="6" fill="#d97706"/><path d="M12 30l6-6 6 5 6-5 6 6" stroke="#f3e5ab" stroke-width="2.2" fill="none" stroke-linejoin="round"/>',
  },
  'crest-sky-island': {
    id: 'crest-sky-island',
    color: '#7dd3fc',
    symbolPath:
      '<path d="M15 28h18a5 5 0 0 0 1-9.9 7 7 0 0 0-13.5-1.5A5.5 5.5 0 0 0 15 28z" stroke="#f3e5ab" stroke-width="2.2" fill="none"/>',
  },
  'crest-water-7': {
    id: 'crest-water-7',
    color: '#0284c7',
    symbolPath:
      '<path d="M14 22c3-4 7-4 10 0s7 4 10 0M14 28c3-4 7-4 10 0s7 4 10 0" stroke="#f3e5ab" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
  },
  'crest-thriller-bark': {
    id: 'crest-thriller-bark',
    color: '#a855f7',
    symbolPath:
      '<path d="M27 14a10 10 0 1 0 7 17 8 8 0 0 1-7-17z" stroke="#f3e5ab" stroke-width="2.2" fill="none"/>',
  },
  'crest-summit-war': {
    id: 'crest-summit-war',
    color: '#ef4444',
    symbolPath:
      '<path d="M24 12l4 9 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" stroke="#f3e5ab" stroke-width="2" fill="none"/>',
  },
  'crest-fishman-island': {
    id: 'crest-fishman-island',
    color: '#14b8a6',
    symbolPath:
      '<path d="M24 13c5 6 8 10 8 14a8 8 0 1 1-16 0c0-4 3-8 8-14z" stroke="#f3e5ab" stroke-width="2.2" fill="none"/>',
  },
  'crest-dressrosa': {
    id: 'crest-dressrosa',
    color: '#f43f5e',
    symbolPath:
      '<circle cx="24" cy="22" r="5" fill="#f3e5ab"/><path d="M24 27v8m0-4l-5-3m5 3l5-3" stroke="#f3e5ab" stroke-width="2.2" stroke-linecap="round"/>',
  },
  'crest-whole-cake': {
    id: 'crest-whole-cake',
    color: '#ec4899',
    symbolPath:
      '<path d="M14 29h20l-2-10-4 4-4-7-4 7-4-4-2 10z" stroke="#f3e5ab" stroke-width="2.2" fill="none" stroke-linejoin="round"/>',
  },
  'crest-wano': {
    id: 'crest-wano',
    color: '#f97316',
    symbolPath:
      '<path d="M14 31l10-15 10 15H14z" stroke="#f3e5ab" stroke-width="2.2" fill="none" stroke-linejoin="round"/><circle cx="24" cy="25" r="2.5" fill="#f5c542"/>',
  },
  'crest-final': {
    id: 'crest-final',
    color: '#d4af37',
    symbolPath:
      '<circle cx="24" cy="24" r="9" stroke="#f3e5ab" stroke-width="2" fill="none"/><path d="M24 11v6m0 14v6M11 24h6m14 0h6" stroke="#f5c542" stroke-width="2.2" stroke-linecap="round"/>',
  },
};
