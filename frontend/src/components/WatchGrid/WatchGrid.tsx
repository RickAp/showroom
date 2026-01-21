import type { Watch } from '../../types/watch';
import { WatchCard } from '../WatchCard';
import './WatchGrid.css';

export interface WatchGridProps {
  watches: Watch[];
  loading?: boolean;
  error?: string | null;
  onWatchClick?: (watch: Watch) => void;
}

export function WatchGrid({ watches, loading, error, onWatchClick }: WatchGridProps) {
  if (loading) {
    return (
      <div className="watch-grid watch-grid--loading">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="watch-card-skeleton">
            <div className="skeleton skeleton--image" />
            <div className="skeleton skeleton--text skeleton--brand" />
            <div className="skeleton skeleton--text skeleton--title" />
            <div className="skeleton skeleton--text skeleton--specs" />
            <div className="skeleton skeleton--text skeleton--price" />
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="watch-grid__message watch-grid__message--error">
        <span className="watch-grid__icon">⚠️</span>
        <h3>Error al cargar</h3>
        <p>{error}</p>
      </div>
    );
  }

  if (watches.length === 0) {
    return (
      <div className="watch-grid__message watch-grid__message--empty">
        <span className="watch-grid__icon">🔍</span>
        <h3>Sin resultados</h3>
        <p>No se encontraron relojes con los filtros seleccionados.</p>
      </div>
    );
  }

  return (
    <div className="watch-grid" data-testid="watch-grid">
      {watches.map((watch) => (
        <WatchCard
          key={watch.id}
          watch={watch}
          onClick={onWatchClick}
        />
      ))}
    </div>
  );
}

export default WatchGrid;
