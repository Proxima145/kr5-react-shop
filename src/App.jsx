import { lazy, Suspense, useCallback, useEffect } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { HomePage } from './pages/HomePage';
import { LoadFeedback } from './components/LoadFeedback';
import { NotFoundPage } from './pages/NotFoundPage';
import { useStoredState } from './utils/useStoredState';
import {
  emptyCart, emptyFavorites, maxQuantity, normalizeCart, normalizeFavorites, promoCode,
} from './utils/cartUtils';

const normalizePromo = (value) => value === promoCode ? value : '';
const normalizeComparison = (value) => normalizeFavorites(value).slice(0, 3);
const normalizeHistory = (value) => normalizeFavorites(value).slice(0, 4);
const CartPage = lazy(() => import('./pages/CartPage').then(({ CartPage }) => ({ default: CartPage })));
const CatalogPage = lazy(() => import('./pages/CatalogPage').then(({ CatalogPage }) => ({ default: CatalogPage })));
const ComparePage = lazy(() => import('./pages/ComparePage').then(({ ComparePage }) => ({ default: ComparePage })));
const FavoritesPage = lazy(() => import('./pages/FavoritesPage').then(({ FavoritesPage }) => ({ default: FavoritesPage })));
const OrderPage = lazy(() => import('./pages/OrderPage').then(({ OrderPage }) => ({ default: OrderPage })));
const ProductPage = lazy(() => import('./pages/ProductPage').then(({ ProductPage }) => ({ default: ProductPage })));

export default function App() {
  const { pathname } = useLocation();
  const [cart, setCart] = useStoredState('sloy-kr5-cart', emptyCart, normalizeCart);
  const [favorites, setFavorites] = useStoredState('sloy-kr5-favorites', emptyFavorites, normalizeFavorites);
  const [promo, setPromo] = useStoredState('sloy-kr5-promo', '', normalizePromo);
  const [comparison, setComparison] = useStoredState('sloy-kr5-compare', emptyFavorites, normalizeComparison);
  const [viewed, setViewed] = useStoredState('sloy-kr5-viewed', emptyFavorites, normalizeHistory);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  function changeQuantity(id, amount) {
    setCart((current) => {
      const updated = { ...current };
      if (amount <= 0) delete updated[id];
      else updated[id] = Math.min(maxQuantity, amount);
      return updated;
    });
  }

  function addToCart(product) {
    if (!product.isAvailable) return;
    setCart((current) => ({
      ...current,
      [product.id]: Math.min(maxQuantity, (current[product.id] ?? 0) + 1),
    }));
  }

  function toggleFavorite(id) {
    setFavorites((current) => current.includes(id)
      ? current.filter((value) => value !== id)
      : [...current, id]);
  }

  function toggleCompare(id) {
    setComparison((current) => {
      if (current.includes(id)) return current.filter((value) => value !== id);
      return current.length < 3 ? [...current, id] : current;
    });
  }

  const rememberProduct = useCallback((id) => {
    setViewed((current) => current[0] === id
      ? current
      : [id, ...current.filter((value) => value !== id)].slice(0, 4));
  }, [setViewed]);

  function clearCart() {
    setCart(emptyCart);
    setPromo('');
  }

  const productActions = { favorites, comparison, addToCart, toggleFavorite, toggleCompare };
  const cartCount = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);

  return (
    <>
      <a className="skip-link" href="#main-content">К содержанию</a>
      <Header cartCount={cartCount} compareCount={comparison.length} />
      <main id="main-content" className="shell main-content" tabIndex={-1}>
        <Suspense fallback={<LoadFeedback loading />}>
          <Routes>
            <Route path="/" element={<HomePage viewed={viewed} clearHistory={() => setViewed(emptyFavorites)} {...productActions} />} />
            <Route path="/catalog" element={<CatalogPage key={pathname} {...productActions} />} />
            <Route path="/catalog/category/:categoryId" element={<CatalogPage key={pathname} {...productActions} />} />
            <Route path="/catalog/:productId" element={<ProductPage key={pathname} rememberProduct={rememberProduct} {...productActions} />} />
            <Route path="/favorites" element={<FavoritesPage {...productActions} />} />
            <Route path="/compare" element={<ComparePage comparison={comparison} toggleCompare={toggleCompare} />} />
            <Route path="/cart" element={<CartPage cart={cart} promo={promo} setPromo={setPromo} changeQuantity={changeQuantity} />} />
            <Route path="/order" element={<OrderPage cart={cart} promo={promo} clearCart={clearCart} />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <footer className="site-footer">
        <div className="shell footer-content">
          <Link className="brand" to="/">Слой<span>.</span></Link>
          <p>Учебный магазин керамики</p>
        </div>
      </footer>
    </>
  );
}
