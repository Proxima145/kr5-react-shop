import { useEffect } from 'react';
import { Button, Chip, Stack } from '@mui/material';
import { Link, useParams } from 'react-router-dom';
import { useProductData } from '../api/useProductData';
import { CompareButton, FavoriteButton } from '../components/ProductCard';
import { LoadFeedback } from '../components/LoadFeedback';
import { Price } from '../components/Price';
import { ProductPhoto } from '../components/ProductPhoto';
import { categories } from '../utils/productUtils';

export function ProductPage({ favorites, comparison, addToCart, toggleFavorite, toggleCompare, rememberProduct }) {
  const { productId } = useParams();
  const { data: product, loading, error, retry } = useProductData(productId);
  useEffect(() => {
    if (product) rememberProduct(product.id);
  }, [product, rememberProduct]);
  if (loading || error) return <LoadFeedback loading={loading} retry={retry} />;
  if (!product) {
    return <section className="empty-page"><h1 className="page-title">Товар не найден</h1>
      <Button component={Link} to="/catalog" variant="outlined">Вернуться в каталог</Button></section>;
  }

  return (
    <>
      <Button component={Link} to="/catalog" sx={{ mb: 2 }}>← Каталог</Button>
      <article className="product-detail">
        <ProductPhoto product={product} eager />
        <div className="detail-copy">
          <p className="muted">{categories[product.category]} · {product.rating.toLocaleString('ru-RU')} из 5</p>
          <h1 className="page-title">{product.title}</h1>
          <p>{product.description}</p>
          <Price product={product} />
          <Chip label={product.isAvailable ? 'В наличии' : 'Нет в наличии'} size="small" variant="outlined"
            color={product.isAvailable ? 'secondary' : 'default'} />
          <Button component={Link} to={`/catalog/category/${product.category}`}>Все товары категории</Button>
          <Stack direction="row" useFlexGap flexWrap="wrap" spacing={1} alignItems="center">
            <Button disabled={!product.isAvailable} onClick={() => addToCart(product)} variant="contained">В корзину</Button>
            <Button component={Link} to={`/order?product=${product.id}`} variant="outlined">Оставить заявку</Button>
            <FavoriteButton product={product} saved={favorites.includes(product.id)} onToggle={toggleFavorite} />
            <CompareButton product={product} comparison={comparison} onToggle={toggleCompare} />
          </Stack>
        </div>
      </article>
    </>
  );
}
