export type ContentType = 'canon' | 'filler' | 'mixed' | 'recap';

export type WatchOrderMode =
  | 'chronological'
  | 'canon-only'
  | 'canon-plus-movies'
  | 'release';

export interface Saga {
  id: string;
  order: number;
  name: string;
  subtitle: string;
  description: string;
  startEpisode: number;
  endEpisode: number;
  seaRegion: string;
  accentColor: string;
  crestId: string;
  isOngoing?: boolean;
}

export interface Arc {
  id: string;
  sagaId: string;
  order: number;
  name: string;
  japaneseName?: string;
  description: string;
  startEpisode: number;
  endEpisode: number;
  type: ContentType;
  location: string;
  keyCharacters: string[];
  /** Optional note about viewing order or filler skip advice */
  watchNote?: string;
}

export interface Episode {
  number: number;
  title: string;
  arcId: string;
  sagaId: string;
  type: ContentType;
  airDate?: string;
  synopsis: string;
  characters: string[];
  location: string;
  isMilestone?: boolean;
  milestoneLabel?: string;
}

export interface MovieSpecial {
  id: string;
  kind: 'movie' | 'special' | 'ova';
  number?: number;
  title: string;
  japaneseTitle?: string;
  releaseYear: number;
  runtimeMinutes: number;
  watchAfterEpisode: number;
  sagaId: string;
  arcId: string;
  isCanon: boolean;
  isOptional: boolean;
  synopsis: string;
  placementNote: string;
  keyCharacters: string[];
}

export type TimelineFilterType = 'all' | ContentType | 'optional';

export interface UserProgress {
  watchedEpisodes: number[];
  watchedMovies: string[];
  lastWatchedEpisode: number | null;
  spoilerProtection: boolean;
  watchOrderMode: WatchOrderMode;
  updatedAt: string;
}
