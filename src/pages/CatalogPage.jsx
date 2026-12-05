import { useState } from 'react';
import { Alert } from '@mui/material';
import { useProductData } from '../api/useProductData';
import { CatalogControls } from '../components/CatalogControls';
import { LoadFeedback } from '../components/LoadFeedback';
import { ProductList } from '../components/ProductList';
import { defaultFilters, getVisibleProducts } from '../utils/productUtils';

export function CatalogPage(productActions) {
  const [filters, setFilters] = useState(defaultFilters);
  const { data, loading, error, retry } = useProductData();
  const products = getVisibleProducts(data ?? [], filters);
  return (
    <>
      <h1 className="page-title">Каталог</h1>
      <CatalogControls
        filters={filters}
        onChange={(key, value) => setFilters((current) => ({ ...current, [key]: value }))}
        onReset={() => setFilters(defaultFilters)}
      />
      {loading || error ? (
        <LoadFeedback loading={loading} retry={retry} skeletonCount={3} />
      ) : (
        <>
          <p className="results" role="status">Найдено изделий: {products.length}</p>
          {products.length > 0 ? <ProductList products={products} {...productActions} /> : (
            <Alert severity="info">{data.length ? 'По этим условиям ничего не найдено.' : 'В каталоге пока нет изделий.'}</Alert>
          )}
        </>
      )}
    </>
  );
}
