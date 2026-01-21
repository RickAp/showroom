import './Header.css';

export interface HeaderProps {
  title?: string;
  subtitle?: string;
}

export function Header({ 
  title = 'Chronos',
  subtitle = 'Colección de Alta Relojería' 
}: HeaderProps) {
  return (
    <header className="header">
      <div className="header__content">
        <div className="header__brand">
          <div className="header__logo">
            <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="2"/>
              <circle cx="20" cy="20" r="2" fill="currentColor"/>
              <line x1="20" y1="20" x2="20" y2="8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <line x1="20" y1="20" x2="28" y2="20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
                <line
                  key={angle}
                  x1={20 + 15 * Math.cos((angle - 90) * Math.PI / 180)}
                  y1={20 + 15 * Math.sin((angle - 90) * Math.PI / 180)}
                  x2={20 + 17 * Math.cos((angle - 90) * Math.PI / 180)}
                  y2={20 + 17 * Math.sin((angle - 90) * Math.PI / 180)}
                  stroke="currentColor"
                  strokeWidth={angle % 90 === 0 ? 2 : 1}
                  strokeLinecap="round"
                />
              ))}
            </svg>
          </div>
          <div className="header__text">
            <h1 className="header__title">{title}</h1>
            <p className="header__subtitle">{subtitle}</p>
          </div>
        </div>
        <nav className="header__nav">
          <span className="header__nav-item header__nav-item--active">Colección</span>
          <span className="header__nav-item">Marcas</span>
          <span className="header__nav-item">Contacto</span>
        </nav>
      </div>
    </header>
  );
}

export default Header;
