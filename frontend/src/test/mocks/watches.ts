import type { Watch } from '../../types/watch';

export const mockWatch: Watch = {
  id: 'test-watch-1',
  title: 'Test Model',
  brand: 'Test Brand',
  description: 'This is a test watch description for unit testing.',
  image: 'https://example.com/watch.jpg',
  price: 5000,
  category: 'diving',
  specs: {
    caseDiameter: 40,
    caseMaterial: 'Steel',
    movement: 'automatic',
    waterResistance: 100,
    strapMaterial: 'Leather',
    powerReserve: 48,
  },
  inStock: true,
  releaseDate: '2024-01-01',
};

export const mockWatchOutOfStock: Watch = {
  ...mockWatch,
  id: 'test-watch-2',
  title: 'Out of Stock Model',
  inStock: false,
};

export const mockWatches: Watch[] = [
  mockWatch,
  mockWatchOutOfStock,
  {
    ...mockWatch,
    id: 'test-watch-3',
    title: 'Another Model',
    brand: 'Another Brand',
    category: 'dress',
    price: 10000,
  },
];

export const mockApiResponse = {
  ':type': 'showroom/components/watchlist',
  ':items': mockWatches,
  ':itemsOrder': mockWatches.map((w) => w.id),
  total: mockWatches.length,
};
