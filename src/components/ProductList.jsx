import { ProductCard } from './ProductCard';

export function ProductList({ products, favorites, addToCart, toggleFavorite }) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          saved={favorites.includes(product.id)}
          onAdd={addToCart}
          onToggleFavorite={toggleFavorite}
        />
      ))}
    </div>
  );
}
