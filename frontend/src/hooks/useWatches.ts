import { useEffect, useReducer, useCallback } from 'react';
import { fetchWatches } from '../services/api';
import type { Watch, WatchFilters } from '../types/watch';

interface WatchesState {
  watches: Watch[];
  loading: boolean;
  error: string | null;
  filters: WatchFilters;
}

type WatchesAction =
  | { type: 'FETCH_START' }
  | { type: 'FETCH_SUCCESS'; payload: Watch[] }
  | { type: 'FETCH_ERROR'; payload: string }
  | { type: 'SET_FILTERS'; payload: WatchFilters };

const initialState: WatchesState = {
  watches: [],
  loading: true,
  error: null,
  filters: {},
};

function watchesReducer(state: WatchesState, action: WatchesAction): WatchesState {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, loading: true, error: null };
    case 'FETCH_SUCCESS':
      return { ...state, loading: false, watches: action.payload };
    case 'FETCH_ERROR':
      return { ...state, loading: false, error: action.payload };
    case 'SET_FILTERS':
      return { ...state, filters: action.payload };
    default:
      return state;
  }
}

export function useWatches() {
  const [state, dispatch] = useReducer(watchesReducer, initialState);

  const loadWatches = useCallback(async (filters?: WatchFilters) => {
    dispatch({ type: 'FETCH_START' });
    try {
      const response = await fetchWatches(filters);
      dispatch({ type: 'FETCH_SUCCESS', payload: response.items });
    } catch (error) {
      dispatch({
        type: 'FETCH_ERROR',
        payload: error instanceof Error ? error.message : 'Error desconocido',
      });
    }
  }, []);

  const setFilters = useCallback((filters: WatchFilters) => {
    dispatch({ type: 'SET_FILTERS', payload: filters });
  }, []);

  useEffect(() => {
    loadWatches(state.filters);
  }, [state.filters, loadWatches]);

  return {
    watches: state.watches,
    loading: state.loading,
    error: state.error,
    filters: state.filters,
    setFilters,
    refetch: () => loadWatches(state.filters),
  };
}

export default useWatches;
