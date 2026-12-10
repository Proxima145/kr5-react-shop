import { Alert } from '@mui/material';
import { ProductCard } from './ProductCard';

export function ProductList({ products, onAdd }) {
  if (!products.length) return <Alert severity="info">По этим условиям ничего не найдено.</Alert>;
  return <div className="product-grid">
    {products.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}
  </div>;
}
