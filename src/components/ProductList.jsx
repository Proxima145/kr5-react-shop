import { Alert } from '@mui/material';
import { ProductCard } from './ProductCard';

export function ProductList({ products, favorites, comparison, addToCart, toggleFavorite, toggleCompare,
  emptyMessage = 'В каталоге пока нет изделий.' }) {
  if (!products.length) return <Alert severity="info">{emptyMessage}</Alert>;

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          saved={favorites.includes(product.id)}
          comparison={comparison}
          onAdd={addToCart}
          onToggleFavorite={toggleFavorite}
          onToggleCompare={toggleCompare}
        />
      ))}
    </div>
  );
}
