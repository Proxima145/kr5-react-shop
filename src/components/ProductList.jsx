import { ProductCard } from './ProductCard';

export function ProductList({ products, onAdd }) {
  if (!products.length) return <p>По этим условиям ничего не найдено.</p>;
  return <div className="product-grid">
    {products.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}
  </div>;
}
