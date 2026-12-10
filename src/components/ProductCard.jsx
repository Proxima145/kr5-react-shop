import { Link } from 'react-router-dom';
import { categories } from '../utils/productUtils';
import { Price } from './Price';
import { ProductPhoto } from './ProductPhoto';

export function ProductCard({ product, onAdd }) {
  return <article className="product-card">
    <ProductPhoto product={product} />
    <p>{categories[product.category]}</p>
    <h2><Link to={`/catalog/${product.id}`}>{product.title}</Link></h2>
    <p>{product.description}</p>
    <Price product={product} />
    <button type="button" disabled={!product.isAvailable} onClick={() => onAdd(product)}>Добавить</button>
  </article>;
}
