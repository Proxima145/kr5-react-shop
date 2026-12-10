import { Link, useParams } from 'react-router-dom';
import { useProductData } from '../api/useProductData';
import { LoadFeedback } from '../components/LoadFeedback';
import { Price } from '../components/Price';
import { ProductPhoto } from '../components/ProductPhoto';

export function ProductPage({ onAdd }) {
  const { productId } = useParams();
  const { data: product, loading, error, retry } = useProductData(productId);
  if (loading || error) return <LoadFeedback loading={loading} retry={retry} />;
  return <ProductDetails product={product} onAdd={onAdd} />;
}

function ProductDetails({ product, onAdd }) {
  if (!product) return <section><h1>Товар не найден</h1><Link to="/catalog">Вернуться в каталог</Link></section>;
  return <article className="product-detail">
    <Link to="/catalog">Назад в каталог</Link>
    <h1>{product.title}</h1>
    <ProductPhoto product={product} eager />
    <p>{product.description}</p><Price product={product} />
    <p>{product.isAvailable ? 'В наличии' : 'Нет в наличии'}</p>
    <button type="button" disabled={!product.isAvailable} onClick={() => onAdd(product)}>Добавить</button>
    <p><Link to={`/order?product=${product.id}`}>Оставить заявку</Link></p>
  </article>;
}
