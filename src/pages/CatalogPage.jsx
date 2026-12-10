import { useState } from 'react';
import { useProductData } from '../api/useProductData';
import { LoadFeedback } from '../components/LoadFeedback';
import { CatalogControls } from '../components/CatalogControls';
import { ProductList } from '../components/ProductList';
import { getVisibleProducts } from '../utils/productUtils';

export function CatalogPage({ onAdd }) {
  const { data: products, loading: isLoading, error, retry } = useProductData();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortType, setSortType] = useState('');
  const visibleProducts = getVisibleProducts(products ?? [], {
    search: searchQuery, category: selectedCategory, sort: sortType,
  });

  return <section>
    <h1>Каталог</h1>
    <CatalogControls searchQuery={searchQuery} selectedCategory={selectedCategory} sortType={sortType}
      onSearch={setSearchQuery} onCategory={setSelectedCategory} onSort={setSortType} />
    {isLoading || error ? <LoadFeedback loading={isLoading} retry={retry} /> : <>
      <p role="status">Найдено изделий: {visibleProducts.length}</p>
      <ProductList products={visibleProducts} onAdd={onAdd} />
    </>}
  </section>;
}
