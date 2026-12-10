import { Route, Routes, useSearchParams } from 'react-router-dom';
import { Header } from './components/Header';
import { useProductData } from './api/useProductData';
import { LoadFeedback } from './components/LoadFeedback';
import { CartPage } from './pages/CartPage';
import { CatalogPage } from './pages/CatalogPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { OrderPage } from './pages/OrderPage';
import { ProductPage } from './pages/ProductPage';
import { useStoredState } from './utils/useStoredState';

function OrderRoute() {
  const [params] = useSearchParams();
  const { data: products, loading, error, retry } = useProductData();
  if (loading || error) return <LoadFeedback loading={loading} retry={retry} />;
  const requested = params.get('product');
  const initialProduct = products.some(({ id }) => String(id) === requested) ? requested : '';
  return <OrderPage products={products} initialProduct={initialProduct} />;
}

export default function App() {
  const [addedCount, setAddedCount] = useStoredState('sloy-practice-count', 0,
    (value) => Number.isInteger(value) && value >= 0 ? value : 0);
  const add = () => setAddedCount((count) => count + 1);
  return <><Header addedCount={addedCount} /><main><Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/catalog" element={<CatalogPage onAdd={add} />} />
    <Route path="/catalog/:productId" element={<ProductPage onAdd={add} />} />
    <Route path="/order" element={<OrderRoute />} />
    <Route path="/cart" element={<CartPage addedCount={addedCount} />} />
    <Route path="*" element={<NotFoundPage />} />
  </Routes></main></>;
}
