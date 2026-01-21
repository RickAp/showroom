import type { Watch } from '../../types/watch';
import { formatPrice, categoryLabels } from '../../services/api';
import './WatchCard.css';

export interface WatchCardProps {
  watch: Watch;
  onClick?: (watch: Watch) => void;
}

export function WatchCard({ watch, onClick }: WatchCardProps) {
  const handleClick = () => {
    onClick?.(watch);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick?.(watch);
    }
  };

  return (
    <article
      className="watch-card"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`Ver detalles de ${watch.brand} ${watch.title}`}
    >
      <div className="watch-card__image-container">
        <img
          src={watch.image}
          alt={`${watch.brand} ${watch.title}`}
          className="watch-card__image"
          loading="lazy"
        />
        {!watch.inStock && (
          <span className="watch-card__badge watch-card__badge--out-of-stock">
            Agotado
          </span>
        )}
        <span className="watch-card__badge watch-card__badge--category">
          {categoryLabels[watch.category] || watch.category}
        </span>
      </div>
      
      <div className="watch-card__content">
        <span className="watch-card__brand">{watch.brand}</span>
        <h3 className="watch-card__title">{watch.title}</h3>
        <p className="watch-card__specs">
          {watch.specs.caseDiameter}mm · {watch.specs.caseMaterial}
        </p>
        <div className="watch-card__footer">
          <span className="watch-card__price">{formatPrice(watch.price)}</span>
          <span className="watch-card__action">Ver más →</span>
        </div>
      </div>
    </article>
  );
}

export default WatchCard;
