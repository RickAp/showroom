import { describe, it, expect, vi, beforeEach } from 'vitest';
import { fetchWatches, fetchWatchById, formatPrice, categoryLabels } from './api';
import { mockApiResponse, mockWatch } from '../test/mocks/watches';

describe('API Service', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  describe('fetchWatches', () => {
    it('fetches watches successfully', async () => {
      vi.mocked(global.fetch).mockResolvedValueOnce({
        ok: true,
        json: async () => mockApiResponse,
      } as Response);

      const result = await fetchWatches();

      expect(result.items).toHaveLength(3);
      expect(result.total).toBe(3);
    });

    it('applies filters to request', async () => {
      vi.mocked(global.fetch).mockResolvedValueOnce({
        ok: true,
        json: async () => mockApiResponse,
      } as Response);

      await fetchWatches({ category: 'diving', brand: 'Test' });

      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('category=diving')
      );
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('brand=Test')
      );
    });

    it('throws error on failed request', async () => {
      vi.mocked(global.fetch).mockResolvedValueOnce({
        ok: false,
        status: 500,
      } as Response);

      await expect(fetchWatches()).rejects.toThrow('Error fetching watches: 500');
    });
  });

  describe('fetchWatchById', () => {
    it('fetches single watch successfully', async () => {
      vi.mocked(global.fetch).mockResolvedValueOnce({
        ok: true,
        json: async () => ({ ':type': 'watch', ...mockWatch }),
      } as Response);

      const result = await fetchWatchById('test-id');

      expect(result.id).toBe(mockWatch.id);
      expect(result.title).toBe(mockWatch.title);
    });

    it('throws specific error on 404', async () => {
      vi.mocked(global.fetch).mockResolvedValueOnce({
        ok: false,
        status: 404,
      } as Response);

      await expect(fetchWatchById('nonexistent')).rejects.toThrow('Watch not found');
    });
  });

  describe('formatPrice', () => {
    it('formats price correctly', () => {
      expect(formatPrice(5000)).toMatch(/5.*000/);
      expect(formatPrice(10500)).toMatch(/10.*500/);
    });
  });

  describe('categoryLabels', () => {
    it('contains all category translations', () => {
      expect(categoryLabels.diving).toBe('Buceo');
      expect(categoryLabels.dress).toBe('Vestir');
      expect(categoryLabels.sport).toBe('Deportivo');
      expect(categoryLabels.pilot).toBe('Aviación');
      expect(categoryLabels.chronograph).toBe('Cronógrafo');
    });
  });
});
