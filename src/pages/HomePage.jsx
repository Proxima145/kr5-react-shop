import { Button } from '@mui/material';
import { Link } from 'react-router-dom';
import { useProductData } from '../api/useProductData';
import { LoadFeedback } from '../components/LoadFeedback';
import { ProductList } from '../components/ProductList';
import { assetUrl } from '../utils/productUtils';

function RecentProducts({ viewed, clearHistory, ...productActions }) {
  const { data, loading, error, retry } = useProductData();
  const recent = viewed.map((id) => data?.find((product) => product.id === id)).filter(Boolean);
  if (!loading && !error && !recent.length) return null;

  return (
    <section className="recent-products" aria-labelledby="recent-title">
      <div className="section-header">
        <h2 id="recent-title">Недавно смотрели</h2>
        <Button onClick={clearHistory}>Очистить историю</Button>
      </div>
      {loading || error ? <LoadFeedback loading={loading} retry={retry} /> :
        <ProductList products={recent} {...productActions} />}
    </section>
  );
}

export function HomePage({ viewed, clearHistory, ...productActions }) {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1>Керамика для дома</h1>
          <p>Кружки, тарелки и вазы ручной работы. Выбери изделие и оставь заявку.</p>
          <Button component={Link} to="/catalog" size="large" variant="contained">Открыть каталог</Button>
        </div>
        <picture>
          <source media="(max-width: 600px)" srcSet={assetUrl('images/hero-portrait.webp')} />
          <img src={assetUrl('images/hero.webp')}
            srcSet={`${assetUrl('images/hero-480.webp')} 480w, ${assetUrl('images/hero-768.webp')} 768w, ${assetUrl('images/hero-1080.webp')} 1080w`}
            sizes="(min-width: 800px) 52vw, 100vw" alt="Керамическая кружка и пиала на столе"
            width="1080" height="756" fetchPriority="high" />
        </picture>
      </section>
      {viewed.length > 0 && <RecentProducts viewed={viewed} clearHistory={clearHistory} {...productActions} />}
    </>
  );
}
