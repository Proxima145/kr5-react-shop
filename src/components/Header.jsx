import { AppBar, Button, Toolbar } from '@mui/material';
import ShoppingBagOutlined from '@mui/icons-material/ShoppingBagOutlined';
import { Link, NavLink } from 'react-router-dom';

export function Header({ addedCount }) {
  return <AppBar position="static" color="transparent" elevation={0}>
    <Toolbar disableGutters className="topbar">
      <Link className="brand" to="/">Слой.</Link>
      <nav aria-label="Основная навигация">
        <Button component={NavLink} end to="/">Главная</Button>
        <Button component={NavLink} to="/catalog">Каталог</Button>
        <Button component={NavLink} to="/order">Заявка</Button>
        <Button component={NavLink} to="/cart" startIcon={<ShoppingBagOutlined />}>Корзина</Button>
      </nav>
      <span aria-live="polite">Добавлено: {addedCount}</span>
    </Toolbar>
  </AppBar>;
}
