import { useState } from 'react';
import { Header, WatchGrid, WatchModal, Filters } from './components';
import { useWatches } from './hooks/useWatches';
import type { Watch } from './types/watch';
import './styles/global.css';

function App() {
  const { watches, loading, error, filters, setFilters } = useWatches();
  const [selectedWatch, setSelectedWatch] = useState<Watch | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleWatchClick = (watch: Watch) => {
    setSelectedWatch(watch);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedWatch(null), 300);
  };

  return (
    <div className="app">
      <Header />
      
      <main className="main">
        <div className="container">
          <section className="hero">
            <h2 className="hero__title">Maestría en cada segundo</h2>
            <p className="hero__subtitle">
              Descubre nuestra exclusiva colección de relojes de las casas más prestigiosas del mundo.
              Cada pieza representa siglos de tradición relojera y artesanía incomparable.
            </p>
          </section>

          <Filters 
            filters={filters} 
            onChange={setFilters}
            total={watches.length}
          />

          <WatchGrid
            watches={watches}
            loading={loading}
            error={error}
            onWatchClick={handleWatchClick}
          />
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          <p className="footer__text">
            © 2024 Chronos Showroom — Prueba Técnica AEM + React
          </p>
          <p className="footer__note">
            Los datos se cargan desde un backend que simula los endpoints de AEM.
          </p>
        </div>
      </footer>

      <WatchModal
        watch={selectedWatch}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default App;
