export interface Watch {
  id: string;
  title: string;
  brand: string;
  description: string;
  image: string;
  price: number;
  category: WatchCategory;
  specs: WatchSpecs;
  inStock: boolean;
  releaseDate?: string;
}

export type WatchCategory = 
  | 'diving'
  | 'dress'
  | 'sport'
  | 'pilot'
  | 'chronograph';

export interface WatchSpecs {
  caseDiameter: number;
  caseMaterial: string;
  movement: 'automatic' | 'manual' | 'quartz';
  waterResistance: number;
  strapMaterial: string;
  powerReserve?: number;
}

export interface WatchListResponse {
  items: Watch[];
  total: number;
}

export interface WatchFilters {
  category?: WatchCategory;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
}
