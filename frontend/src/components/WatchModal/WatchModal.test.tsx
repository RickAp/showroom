import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { WatchModal } from './WatchModal';
import { mockWatch, mockWatchOutOfStock } from '../../test/mocks/watches';

describe('WatchModal', () => {
  it('renders nothing when watch is null', () => {
    const { container } = render(
      <WatchModal watch={null} isOpen={false} onClose={() => {}} />
    );
    
    expect(container.querySelector('dialog')).toBeNull();
  });

  it('renders watch details when open', () => {
    render(
      <WatchModal watch={mockWatch} isOpen={true} onClose={() => {}} />
    );
    
    expect(screen.getByText(mockWatch.title)).toBeInTheDocument();
    expect(screen.getByText(mockWatch.brand)).toBeInTheDocument();
    expect(screen.getByText(mockWatch.description)).toBeInTheDocument();
  });

  it('displays specifications correctly', () => {
    render(
      <WatchModal watch={mockWatch} isOpen={true} onClose={() => {}} />
    );
    
    expect(screen.getByText(/40 mm/)).toBeInTheDocument();
    expect(screen.getByText('Steel')).toBeInTheDocument();
    expect(screen.getByText('Automático')).toBeInTheDocument();
    expect(screen.getByText(/100 m/)).toBeInTheDocument();
    expect(screen.getByText('Leather')).toBeInTheDocument();
    expect(screen.getByText(/48 horas/)).toBeInTheDocument();
  });

  it('shows availability status when in stock', () => {
    render(
      <WatchModal watch={mockWatch} isOpen={true} onClose={() => {}} />
    );
    
    expect(screen.getByText('● Disponible')).toBeInTheDocument();
  });

  it('shows out of stock status', () => {
    render(
      <WatchModal watch={mockWatchOutOfStock} isOpen={true} onClose={() => {}} />
    );
    
    expect(screen.getByText('○ Agotado')).toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', () => {
    const handleClose = vi.fn();
    render(
      <WatchModal watch={mockWatch} isOpen={true} onClose={handleClose} />
    );
    
    fireEvent.click(screen.getByLabelText('Cerrar modal'));
    
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('disables CTA button when out of stock', () => {
    render(
      <WatchModal watch={mockWatchOutOfStock} isOpen={true} onClose={() => {}} />
    );
    
    const ctaButton = screen.getByText(/Notificarme/);
    expect(ctaButton).toBeDisabled();
  });

  it('enables CTA button when in stock', () => {
    render(
      <WatchModal watch={mockWatch} isOpen={true} onClose={() => {}} />
    );
    
    const ctaButton = screen.getByText(/Consultar disponibilidad/);
    expect(ctaButton).not.toBeDisabled();
  });
});
