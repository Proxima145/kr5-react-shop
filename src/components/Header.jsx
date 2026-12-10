import { AppBar, Badge, Button, IconButton, Toolbar } from '@mui/material';
import { useColorScheme } from '@mui/material/styles';
import CompareArrowsOutlined from '@mui/icons-material/CompareArrowsOutlined';
import DarkModeOutlined from '@mui/icons-material/DarkModeOutlined';
import FavoriteBorderOutlined from '@mui/icons-material/FavoriteBorderOutlined';
import LightModeOutlined from '@mui/icons-material/LightModeOutlined';
import ShoppingBagOutlined from '@mui/icons-material/ShoppingBagOutlined';
import StorefrontOutlined from '@mui/icons-material/StorefrontOutlined';
import { Link, NavLink } from 'react-router-dom';

export function Header({ cartCount, compareCount }) {
  const { mode, setMode } = useColorScheme();
  const dark = mode === 'dark';

  return (
    <AppBar position="static" color="transparent" elevation={0} className="site-header">
      <Toolbar disableGutters className="shell topbar">
        <Link className="brand" to="/" aria-label="Слой, главная">Слой<span>.</span></Link>
        <nav className="topnav" aria-label="Основная навигация">
          <Button component={NavLink} to="/catalog" startIcon={<StorefrontOutlined />}>Каталог</Button>
          <Button component={NavLink} to="/favorites" startIcon={<FavoriteBorderOutlined />}>Избранное</Button>
          <Button component={NavLink} to="/compare" startIcon={<CompareArrowsOutlined />}>
            Сравнение {compareCount > 0 && <Badge className="nav-count" color="primary" badgeContent={compareCount} />}
          </Button>
          <Button component={NavLink} to="/cart" startIcon={<ShoppingBagOutlined />}>
            Корзина {cartCount > 0 && <Badge className="nav-count" color="primary" badgeContent={cartCount} max={99} />}
          </Button>
        </nav>
        <IconButton className="theme-toggle" color="primary" aria-label="Тёмная тема" aria-pressed={dark}
          title={dark ? 'Включить светлую тему' : 'Включить тёмную тему'}
          onClick={() => setMode(dark ? 'light' : 'dark')}>
          {dark ? <LightModeOutlined /> : <DarkModeOutlined />}
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}
