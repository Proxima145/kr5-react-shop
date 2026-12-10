import { useState } from 'react';
import { CatalogControls } from '../components/CatalogControls';
import { ProductList } from '../components/ProductList';
import { getVisibleProducts } from '../utils/productUtils';

export function CatalogPage({ products, onAdd }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortType, setSortType] = useState('');
  const visibleProducts = getVisibleProducts(products, {
    search: searchQuery, category: selectedCategory, sort: sortType,
  });

  return <section>
    <h1>Каталог</h1>
    <CatalogControls searchQuery={searchQuery} selectedCategory={selectedCategory} sortType={sortType}
      onSearch={setSearchQuery} onCategory={setSelectedCategory} onSort={setSortType} />
    <p role="status">Найдено изделий: {visibleProducts.length}</p>
    <ProductList products={visibleProducts} onAdd={onAdd} />
  </section>;
}
