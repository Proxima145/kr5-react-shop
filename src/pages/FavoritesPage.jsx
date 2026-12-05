import { Button } from '@mui/material';
import { Link } from 'react-router-dom';
import { useProductData } from '../api/useProductData';
import { LoadFeedback } from '../components/LoadFeedback';
import { ProductList } from '../components/ProductList';

export function FavoritesPage(productActions) {
  const { favorites } = productActions;
  const { data, loading, error, retry } = useProductData();
  const saved = (data ?? []).filter(({ id }) => favorites.includes(id));

  return (
    <>
      <h1 className="page-title">Избранное</h1>
      {loading || error ? <LoadFeedback loading={loading} retry={retry} /> : saved.length ? (
        <ProductList products={saved} {...productActions} />
      ) : <div className="empty-page"><p>Здесь появятся изделия, которые ты сохранишь из каталога.</p>
        <Button component={Link} to="/catalog" variant="outlined">В каталог</Button></div>}
    </>
  );
}
