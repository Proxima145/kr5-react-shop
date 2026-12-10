import { useStoredState } from './utils/useStoredState';
import { Header } from './components/Header';
import { products } from './data/products';
import { CatalogPage } from './pages/CatalogPage';
import { OrderPage } from './pages/OrderPage';

export default function App() {
  const [addedCount, setAddedCount] = useStoredState('sloy-practice-count', 0,
    (value) => Number.isInteger(value) && value >= 0 ? value : 0);
  return <><Header addedCount={addedCount} />
    <main><CatalogPage products={products} onAdd={() => setAddedCount((count) => count + 1)} /><OrderPage products={products} /></main>
  </>;
}
