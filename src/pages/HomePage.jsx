import { Button } from '@mui/material';
import { Link } from 'react-router-dom';
import { assetUrl } from '../utils/productUtils';

export function HomePage() {
  return (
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
  );
}
