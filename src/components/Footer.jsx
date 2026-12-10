import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-content">
        <div>
          <Link className="brand" to="/" aria-label="Слой, на главную">Слой<span>.</span></Link>
          <p>Учебный магазин керамики</p>
        </div>
        <nav className="footer-nav" aria-label="Навигация в подвале">
          <Link to="/catalog">Каталог</Link>
          <Link to="/order">Оставить заявку</Link>
        </nav>
      </div>
    </footer>
  );
}
