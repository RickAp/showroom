import type { Watch, WatchListResponse, WatchFilters } from '../types/watch';

const API_BASE_URL = '/api';

interface AEMResponse<T> {
  ':type': string;
  ':items'?: T[];
  ':itemsOrder'?: string[];
  total?: number;
}

export async function fetchWatches(filters?: WatchFilters): Promise<WatchListResponse> {
  const params = new URLSearchParams();
  
  if (filters?.category) params.append('category', filters.category);
  if (filters?.brand) params.append('brand', filters.brand);
  if (filters?.minPrice) params.append('minPrice', filters.minPrice.toString());
  if (filters?.maxPrice) params.append('maxPrice', filters.maxPrice.toString());
  if (filters?.inStock !== undefined) params.append('inStock', filters.inStock.toString());
  
  const url = `${API_BASE_URL}/watches${params.toString() ? `?${params}` : ''}`;
  
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`Error fetching watches: ${response.status}`);
  }
  
  const data: AEMResponse<Watch> = await response.json();
  
  return {
    items: data[':items'] || [],
    total: data.total || 0,
  };
}

export async function fetchWatchById(id: string): Promise<Watch> {
  const response = await fetch(`${API_BASE_URL}/watches/${id}`);
  
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('Watch not found');
    }
    throw new Error(`Error fetching watch: ${response.status}`);
  }
  
  const data = await response.json();
  
  const { ':type': _type, ...watch } = data;
  return watch as Watch;
}

export async function fetchCategories(): Promise<string[]> {
  const response = await fetch(`${API_BASE_URL}/categories`);
  
  if (!response.ok) {
    throw new Error(`Error fetching categories: ${response.status}`);
  }
  
  const data = await response.json();
  return data.items || [];
}

export async function fetchBrands(): Promise<string[]> {
  const response = await fetch(`${API_BASE_URL}/brands`);
  
  if (!response.ok) {
    throw new Error(`Error fetching brands: ${response.status}`);
  }
  
  const data = await response.json();
  return data.items || [];
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export const categoryLabels: Record<string, string> = {
  diving: 'Buceo',
  dress: 'Vestir',
  sport: 'Deportivo',
  pilot: 'Aviación',
  chronograph: 'Cronógrafo',
};

export const movementLabels: Record<string, string> = {
  automatic: 'Automático',
  manual: 'Cuerda manual',
  quartz: 'Cuarzo',
};
