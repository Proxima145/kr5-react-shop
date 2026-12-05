import { AppBar, Badge, Button, Toolbar } from '@mui/material';
import { Link, NavLink } from 'react-router-dom';

export function Header({ cartCount, compareCount }) {
  return (
    <AppBar position="static" color="transparent" elevation={0} className="site-header">
      <Toolbar disableGutters className="shell topbar">
        <Link className="brand" to="/" aria-label="Слой, главная">Слой<span>.</span></Link>
        <nav className="topnav" aria-label="Основная навигация">
          <Button component={NavLink} to="/catalog">Каталог</Button>
          <Button component={NavLink} to="/favorites">Избранное</Button>
          <Button component={NavLink} to="/compare">
            <Badge color="primary" badgeContent={compareCount} sx={{ mr: compareCount ? 1.6 : 0 }}>
              Сравнение
            </Badge>
          </Button>
          <Button component={NavLink} to="/cart">
            <Badge color="primary" badgeContent={cartCount} sx={{ mr: cartCount ? 1.6 : 0 }}>
              Корзина
            </Badge>
          </Button>
        </nav>
      </Toolbar>
    </AppBar>
  );
}
