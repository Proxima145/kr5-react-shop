import { useState } from 'react';
import { Header } from './components/Header';
import { products } from './data/products';
import { CatalogPage } from './pages/CatalogPage';

export default function App() {
  const [addedCount, setAddedCount] = useState(0);
  return <><Header addedCount={addedCount} />
    <main><CatalogPage products={products} onAdd={() => setAddedCount((count) => count + 1)} /></main>
  </>;
}
