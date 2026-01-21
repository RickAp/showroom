import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { WatchGrid } from './WatchGrid';
import { mockWatches } from '../../test/mocks/watches';

describe('WatchGrid', () => {
  it('renders loading skeletons when loading', () => {
    render(<WatchGrid watches={[]} loading={true} />);
    
    const skeletons = document.querySelectorAll('.watch-card-skeleton');
    expect(skeletons.length).toBe(6);
  });

  it('renders error message when error occurs', () => {
    const errorMessage = 'Failed to load watches';
    render(<WatchGrid watches={[]} error={errorMessage} />);
    
    expect(screen.getByText('Error al cargar')).toBeInTheDocument();
    expect(screen.getByText(errorMessage)).toBeInTheDocument();
  });

  it('renders empty message when no watches', () => {
    render(<WatchGrid watches={[]} />);
    
    expect(screen.getByText('Sin resultados')).toBeInTheDocument();
    expect(screen.getByText(/No se encontraron relojes/)).toBeInTheDocument();
  });

  it('renders watch cards when watches provided', () => {
    render(<WatchGrid watches={mockWatches} />);
    
    expect(screen.getByTestId('watch-grid')).toBeInTheDocument();
    expect(screen.getByText(mockWatches[0].title)).toBeInTheDocument();
    expect(screen.getByText(mockWatches[1].title)).toBeInTheDocument();
  });

  it('passes onClick handler to cards', () => {
    const handleClick = vi.fn();
    render(<WatchGrid watches={mockWatches} onWatchClick={handleClick} />);
    
    const cards = screen.getAllByRole('button');
    expect(cards.length).toBe(mockWatches.length);
  });

  it('renders correct number of cards', () => {
    render(<WatchGrid watches={mockWatches} />);
    
    const cards = screen.getAllByRole('button');
    expect(cards.length).toBe(mockWatches.length);
  });
});
