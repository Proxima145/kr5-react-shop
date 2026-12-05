import { ProductCard } from './ProductCard';

export function ProductList({ products, favorites, comparison, addToCart, toggleFavorite, toggleCompare }) {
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
