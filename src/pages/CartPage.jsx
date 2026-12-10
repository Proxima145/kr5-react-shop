import { Link } from 'react-router-dom';

export function CartPage({ addedCount }) {
  return <section><h1>Корзина</h1>
    <p>{addedCount ? `Добавлено изделий: ${addedCount}` : 'Корзина пока пуста.'}</p>
    <Link to="/catalog">Перейти в каталог</Link>
  </section>;
}
