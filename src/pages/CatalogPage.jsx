import { useState } from 'react';
import { Alert, Button } from '@mui/material';
import { Link, useParams } from 'react-router-dom';
import { useProductData } from '../api/useProductData';
import { CatalogControls } from '../components/CatalogControls';
import { LoadFeedback } from '../components/LoadFeedback';
import { ProductList } from '../components/ProductList';
import { categories, defaultFilters, getVisibleProducts } from '../utils/productUtils';

export function CatalogPage(productActions) {
  const { categoryId } = useParams();
  const validCategory = categoryId && Object.hasOwn(categories, categoryId);
  const initialFilters = { ...defaultFilters, category: validCategory ? categoryId : '' };
  const [filters, setFilters] = useState(initialFilters);
  const { data, loading, error, retry } = useProductData();
  const products = getVisibleProducts(data ?? [], filters);
  if (categoryId && !validCategory) {
    return <section className="empty-page"><h1 className="page-title">Категория не найдена</h1>
      <Button component={Link} to="/catalog" variant="outlined">Открыть каталог</Button></section>;
  }

  return (
    <>
      <h1 className="page-title">{validCategory ? categories[categoryId] : 'Каталог'}</h1>
      <nav className="category-nav" aria-label="Категории товаров">
        <Button component={Link} to="/catalog" variant={validCategory ? 'text' : 'outlined'}
          aria-current={validCategory ? undefined : 'page'}>Все товары</Button>
        {Object.entries(categories).map(([id, name]) => (
          <Button key={id} component={Link} to={`/catalog/category/${id}`}
            aria-current={id === categoryId ? 'page' : undefined}
            variant={id === categoryId ? 'outlined' : 'text'}>{name}</Button>
        ))}
      </nav>
      <CatalogControls
        filters={filters}
        onChange={(key, value) => setFilters((current) => ({ ...current, [key]: value }))}
        onReset={() => setFilters(initialFilters)}
        showCategory={!validCategory}
      />
      {productActions.comparison.length === 3 && (
        <Alert severity="info" action={<Button component={Link} to="/compare">Открыть сравнение</Button>}>
          Выбрано три изделия. Убери одно, чтобы добавить другое.
        </Alert>
      )}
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
