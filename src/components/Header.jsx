import { Link, NavLink } from 'react-router-dom';

export function Header({ addedCount }) {
  return <header className="topbar">
    <Link className="brand" to="/">Слой.</Link>
    <nav aria-label="Основная навигация">
      <NavLink end to="/">Главная</NavLink><NavLink to="/catalog">Каталог</NavLink>
      <NavLink to="/order">Заявка</NavLink><NavLink to="/cart">Корзина</NavLink>
    </nav>
    <span aria-live="polite">Добавлено: {addedCount}</span>
  </header>;
}
