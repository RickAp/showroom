import { useEffect, useRef } from 'react';
import type { Watch } from '../../types/watch';
import { formatPrice, categoryLabels, movementLabels } from '../../services/api';
import './WatchModal.css';

export interface WatchModalProps {
  watch: Watch | null;
  isOpen: boolean;
  onClose: () => void;
}

export function WatchModal({ watch, isOpen, onClose }: WatchModalProps) {
  const modalRef = useRef<HTMLDialogElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = modalRef.current;
    if (!dialog) return;

    if (isOpen) {
      previousActiveElement.current = document.activeElement as HTMLElement;
      dialog.showModal();
      document.body.style.overflow = 'hidden';
    } else {
      dialog.close();
      document.body.style.overflow = '';
      previousActiveElement.current?.focus();
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === modalRef.current) {
      onClose();
    }
  };

  if (!watch) return null;

  return (
    <dialog
      ref={modalRef}
      className="watch-modal"
      onClick={handleBackdropClick}
      aria-labelledby="modal-title"
    >
      <div className="watch-modal__container">
        <button
          className="watch-modal__close"
          onClick={onClose}
          aria-label="Cerrar modal"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="watch-modal__content">
          <div className="watch-modal__image-section">
            <img
              src={watch.image}
              alt={`${watch.brand} ${watch.title}`}
              className="watch-modal__image"
            />
            <span className="watch-modal__category">
              {categoryLabels[watch.category] || watch.category}
            </span>
          </div>

          <div className="watch-modal__info-section">
            <header className="watch-modal__header">
              <span className="watch-modal__brand">{watch.brand}</span>
              <h2 id="modal-title" className="watch-modal__title">{watch.title}</h2>
              <div className="watch-modal__status">
                <span className={`watch-modal__availability ${watch.inStock ? 'in-stock' : 'out-of-stock'}`}>
                  {watch.inStock ? '● Disponible' : '○ Agotado'}
                </span>
                <span className="watch-modal__price">{formatPrice(watch.price)}</span>
              </div>
            </header>

            <p className="watch-modal__description">{watch.description}</p>

            <section className="watch-modal__specs">
              <h3 className="watch-modal__specs-title">Especificaciones</h3>
              <dl className="watch-modal__specs-list">
                <div className="watch-modal__spec">
                  <dt>Diámetro</dt>
                  <dd>{watch.specs.caseDiameter} mm</dd>
                </div>
                <div className="watch-modal__spec">
                  <dt>Material caja</dt>
                  <dd>{watch.specs.caseMaterial}</dd>
                </div>
                <div className="watch-modal__spec">
                  <dt>Movimiento</dt>
                  <dd>{movementLabels[watch.specs.movement] || watch.specs.movement}</dd>
                </div>
                <div className="watch-modal__spec">
                  <dt>Resistencia agua</dt>
                  <dd>{watch.specs.waterResistance} m</dd>
                </div>
                <div className="watch-modal__spec">
                  <dt>Correa</dt>
                  <dd>{watch.specs.strapMaterial}</dd>
                </div>
                {watch.specs.powerReserve && (
                  <div className="watch-modal__spec">
                    <dt>Reserva marcha</dt>
                    <dd>{watch.specs.powerReserve} horas</dd>
                  </div>
                )}
              </dl>
            </section>

            <div className="watch-modal__actions">
              <button className="watch-modal__cta" disabled={!watch.inStock}>
                {watch.inStock ? 'Consultar disponibilidad' : 'Notificarme cuando esté disponible'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}

export default WatchModal;
