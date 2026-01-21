import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { WatchCard } from './WatchCard';
import { mockWatch, mockWatchOutOfStock } from '../../test/mocks/watches';

describe('WatchCard', () => {
  it('renders watch information correctly', () => {
    render(<WatchCard watch={mockWatch} />);
    
    expect(screen.getByText(mockWatch.brand)).toBeInTheDocument();
    expect(screen.getByText(mockWatch.title)).toBeInTheDocument();
    expect(screen.getByText(/5000.*US\$/)).toBeInTheDocument();
    expect(screen.getByAltText(`${mockWatch.brand} ${mockWatch.title}`)).toBeInTheDocument();
  });

  it('displays category badge', () => {
    render(<WatchCard watch={mockWatch} />);
    
    expect(screen.getByText('Buceo')).toBeInTheDocument();
  });

  it('shows out of stock badge when not available', () => {
    render(<WatchCard watch={mockWatchOutOfStock} />);
    
    expect(screen.getByText('Agotado')).toBeInTheDocument();
  });

  it('does not show out of stock badge when available', () => {
    render(<WatchCard watch={mockWatch} />);
    
    expect(screen.queryByText('Agotado')).not.toBeInTheDocument();
  });

  it('calls onClick when card is clicked', () => {
    const handleClick = vi.fn();
    render(<WatchCard watch={mockWatch} onClick={handleClick} />);
    
    fireEvent.click(screen.getByRole('button'));
    
    expect(handleClick).toHaveBeenCalledTimes(1);
    expect(handleClick).toHaveBeenCalledWith(mockWatch);
  });

  it('calls onClick when Enter key is pressed', () => {
    const handleClick = vi.fn();
    render(<WatchCard watch={mockWatch} onClick={handleClick} />);
    
    fireEvent.keyDown(screen.getByRole('button'), { key: 'Enter' });
    
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('has correct aria-label for accessibility', () => {
    render(<WatchCard watch={mockWatch} />);
    
    expect(screen.getByRole('button')).toHaveAttribute(
      'aria-label',
      `Ver detalles de ${mockWatch.brand} ${mockWatch.title}`
    );
  });

  it('displays specs information', () => {
    render(<WatchCard watch={mockWatch} />);
    
    expect(screen.getByText(/40mm/)).toBeInTheDocument();
    expect(screen.getByText(/Steel/)).toBeInTheDocument();
  });
});
