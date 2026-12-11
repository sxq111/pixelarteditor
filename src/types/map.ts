export interface RawMapItem {
  file: string;
  stem: string;
  zh: string;
  en: string;
  category: string;
  width: number;
  height: number;
  colorCount: number;
  colors: string[];
  license: string;
}

export interface RawManifest {
  total: number;
  maps: RawMapItem[];
}

export interface MapItem extends RawMapItem {
  id: number;
  isNew: boolean;
  categoryZh: string;
  imageUrl: string;
}

export type FilterKey =
  | 'NEW875_14C'
  | 'NEW200_REAL'
  | 'NEW300'
  | 'NEW200'
  | 'NEW100'
  | 'ALL'
  | (string & {});

export interface FilterOption {
  key: FilterKey;
  label: string;
  count: number;
}

export interface PixelStats {
  valid: number;
  total: number;
  transparent: number;
  width: number;
  height: number;
  ratioPercent: number;
  elapsedMs: number;
}
