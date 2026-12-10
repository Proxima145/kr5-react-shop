import { Link } from 'react-router-dom';
import { assetUrl } from '../utils/productUtils';

export function HomePage() {
  return <section className="product-detail">
    <h1>Керамика для дома</h1>
    <img className="product-photo" src={assetUrl('images/hero-768.webp')} alt="Керамическая кружка на столе" />
    <p>Кружки, тарелки и вазы ручной работы.</p>
    <Link to="/catalog">Открыть каталог</Link>
  </section>;
}
