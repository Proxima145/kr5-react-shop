import { useState } from 'react';
import { Alert, Button, Paper, Stack, TextField } from '@mui/material';
import DownloadOutlined from '@mui/icons-material/DownloadOutlined';
import { Link } from 'react-router-dom';
import { useProductData } from '../api/useProductData';
import { LoadFeedback } from '../components/LoadFeedback';
import { cartSummary, maxQuantity, promoCode } from '../utils/cartUtils';
import { formatPrice, unitPrice } from '../utils/productUtils';

export function CartPage({ cart, promo, setPromo, changeQuantity }) {
  const { data, loading, error, retry } = useProductData();
  const [code, setCode] = useState(promo);
  const [invalidCode, setInvalidCode] = useState(false);
  const { items, subtotal, discount, total } = cartSummary(data ?? [], cart, promo);

  function applyPromo(event) {
    event.preventDefault();
    const entered = code.trim().toUpperCase();
    const valid = entered === promoCode;
    setPromo(valid ? promoCode : '');
    setInvalidCode(Boolean(entered) && !valid);
  }

  function downloadList() {
    const lines = [
      'Корзина магазина «Слой»',
      '',
      ...items.map(({ product, quantity }) => `${product.title} × ${quantity} — ${formatPrice(unitPrice(product) * quantity)}`),
      '',
      `Товары: ${formatPrice(subtotal)}`,
      ...(discount ? [`Скидка: ${formatPrice(discount)}`] : []),
      `К оплате: ${formatPrice(total)}`,
    ];
    const url = URL.createObjectURL(new Blob(['\uFEFF', lines.join('\r\n')], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'sloy-cart.txt';
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <>
      <h1 className="page-title">Корзина</h1>
      {loading || error ? <LoadFeedback loading={loading} retry={retry} /> : items.length ? (
        <div className="cart-layout">
          <ul className="cart-items">
            {items.map(({ product, quantity }) => (
              <li key={product.id}>
                <Paper variant="outlined" className="cart-row">
                  <div>
                    <Link to={`/catalog/${product.id}`}>{product.title}</Link>
                    <p className="muted">{formatPrice(unitPrice(product))} за шт.</p>
                  </div>
                  <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
                    <Button size="small" sx={{ minWidth: 42, minHeight: 42 }} disabled={quantity <= 1}
                      aria-label={`Уменьшить количество: ${product.title}`}
                      onClick={() => changeQuantity(product.id, quantity - 1)}>−</Button>
                    <output aria-label={`Количество: ${product.title}`}>{quantity}</output>
                    <Button size="small" sx={{ minWidth: 42, minHeight: 42 }} disabled={quantity >= maxQuantity}
                      aria-label={`Увеличить количество: ${product.title}`}
                      onClick={() => changeQuantity(product.id, quantity + 1)}>+</Button>
                  </Stack>
                  <strong>{formatPrice(unitPrice(product) * quantity)}</strong>
                  <Button size="small" aria-label={`Удалить: ${product.title}`}
                    onClick={() => changeQuantity(product.id, 0)}>Удалить</Button>
                </Paper>
              </li>
            ))}
          </ul>
          <Paper variant="outlined" className="cart-total">
            <h2>Итого</h2>
            <form onSubmit={applyPromo} className="promo">
              <TextField id="promo" label="Промокод" value={code} error={invalidCode}
                helperText={invalidCode ? 'Такого промокода нет.' : undefined}
                onChange={(event) => { setCode(event.target.value); setInvalidCode(false); }} />
              <Button type="submit" variant="outlined">Применить</Button>
            </form>
            {promo && <Alert severity="success">Промокод применён. Скидка 10%.</Alert>}
            <dl aria-live="polite">
              <div><dt>Товары</dt><dd>{formatPrice(subtotal)}</dd></div>
              {discount > 0 && <div><dt>Скидка</dt><dd>−{formatPrice(discount)}</dd></div>}
              <div><dt>К оплате</dt><dd><strong>{formatPrice(total)}</strong></dd></div>
            </dl>
            <Button component={Link} to="/order?from=cart" variant="contained" fullWidth>Оформить заявку</Button>
            <Button onClick={downloadList} startIcon={<DownloadOutlined />} fullWidth sx={{ mt: 1 }}>
              Скачать список
            </Button>
          </Paper>
        </div>
      ) : <div className="empty-page"><p>В корзине пока ничего нет.</p>
        <Button component={Link} to="/catalog" variant="outlined">Перейти в каталог</Button></div>}
    </>
  );
}
