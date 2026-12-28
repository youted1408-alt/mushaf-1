export type RiwayaId = 'warsh-azraq' | 'warsh-asbahani' | 'qaloon' | 'hafs';

export type MushafEditionFolder = 'warsh-kfqc' | 'qalon-kfqc' | 'hafs-kfqc';

export type ThemeMode = 'paper' | 'white' | 'sepia' | 'night';

export type FitMode = 'fit-page' | 'fit-width' | 'two-page';

export type ClickAction = 'recite' | 'highlight';

export type RepeatMode = 'off' | 'ayah' | 'page' | 'surah';

export interface Reciter {
  id: number;
  nameEn: string;
  nameAr: string;
  style?: string;
  server: string;
}

export interface RiwayaConfig {
  id: RiwayaId;
  shortLabel: string;
  labelEn: string;
  labelAr: string;
  editionFolder: MushafEditionFolder;
  countingNote: string;
  layoutNote?: string;
  reciters: Reciter[];
}

export interface AyahPolygon {
  id: string;
  surah: number;
  ayah: number;
  d: string;
}

export interface MushafPageData {
  page: number;
  edition: MushafEditionFolder;
  svgUrl: string;
  fallbackUrl: string;
  viewBox: string;
  aspectRatio: number;
  polygons: AyahPolygon[];
}

export interface AyahTiming {
  ayah: number;
  start_time: number; // ms
  end_time: number;   // ms
}

export interface Bookmark {
  id: string;
  page: number;
  riwaya: RiwayaId;
  surahId: number;
  ayah?: number;
  label: string;
  createdAt: number;
}

export interface ReadingPreferences {
  riwaya: RiwayaId;
  recitersByRiwaya: Record<RiwayaId, number>;
  page: number;
  theme: ThemeMode;
  fitMode: FitMode;
  zoom: number;
  clickAction: ClickAction;
  autoTurn: boolean;
  repeatMode: RepeatMode;
  playbackRate: number;
  volume: number;
  bookmarks: Bookmark[];
}

export const MUSHAF_CDN_BASE = 'https://cdn.quran.ws/svg/pages/v1.1.2';
