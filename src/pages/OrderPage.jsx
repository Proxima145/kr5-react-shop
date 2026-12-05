import { useEffect, useRef, useState } from 'react';
import { Alert, Button, Checkbox, FormControl, FormControlLabel, FormHelperText, MenuItem, Stack } from '@mui/material';
import { Link, useSearchParams } from 'react-router-dom';
import { useProductData } from '../api/useProductData';
import { FormField } from '../components/FormField';
import { LoadFeedback } from '../components/LoadFeedback';
import { cartSummary } from '../utils/cartUtils';
import { emptyOrder, normalizeDraft, validateOrder } from '../utils/formValidation';
import { formatPrice } from '../utils/productUtils';
import { useStoredState } from '../utils/useStoredState';

export function OrderPage({ cart, promo, clearCart }) {
  const [params] = useSearchParams();
  const { data, loading, error, retry } = useProductData();
  const [values, setValues] = useStoredState('sloy-kr5-order', emptyOrder, normalizeDraft);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const pendingRequest = useRef(null);
  const { items, total } = cartSummary(data ?? [], cart, promo);
  const fromCart = params.get('from') === 'cart' && items.length > 0;
  const requestedProduct = params.get('product');
  const productOptions = (data ?? []).map(({ id, title }) => [String(id), title]);

  useEffect(() => {
    if (fromCart) setValues((current) => ({ ...current, product: 'cart' }));
    else if (data?.some(({ id }) => String(id) === requestedProduct)) {
      setValues((current) => ({ ...current, product: requestedProduct }));
    }
  }, [data, fromCart, requestedProduct, setValues]);

  useEffect(() => () => clearTimeout(pendingRequest.current), []);

  const availableOptions = [
    ...(fromCart ? [['cart', 'Изделия из корзины']] : []),
    ...productOptions,
    ['custom', 'Вопрос о заказе'],
  ];
  const selectedProduct = availableOptions.some(([id]) => id === values.product) ? values.product : '';

  function changeField(name, value) {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    if (status === 'success') setStatus('idle');
  }

  function submitOrder(event) {
    event.preventDefault();
    if (pendingRequest.current || loading || error) return;
    const problems = validateOrder({ ...values, product: selectedProduct }, availableOptions.map(([id]) => id));
    setErrors(problems);

    const first = Object.keys(problems)[0];
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }

    setStatus('sending');
    pendingRequest.current = setTimeout(() => {
      pendingRequest.current = null;
      if (fromCart && selectedProduct === 'cart') clearCart();
      setValues(emptyOrder);
      setStatus('success');
    }, 350);
  }

  const field = (id) => ({ id, error: errors[id], value: values[id], onChange: changeField });
  const busy = status === 'sending';

  return (
    <>
      <h1 className="page-title">Заявка</h1>
      {loading || error ? <LoadFeedback loading={loading} retry={retry} /> : (
        <div className="order-layout">
          <Stack component="form" spacing={2} noValidate onSubmit={submitOrder} className="order-form">
            <fieldset disabled={busy}>
              <legend className="visually-hidden">Контактные данные</legend>
              <Stack spacing={2}>
                <FormField {...field('name')} label="Имя" autoComplete="name" required slotProps={{ htmlInput: { maxLength: 80 } }} />
                <FormField {...field('email')} label="E-mail" type="email" autoComplete="email" required />
                <FormField {...field('phone')} label="Телефон" type="tel" autoComplete="tel" required
                  slotProps={{ htmlInput: { maxLength: 24 } }} />
                <FormField {...field('product')} value={selectedProduct} label="Товар или тема заявки" select required>
                  <MenuItem value="">Выбери товар или тему</MenuItem>
                  {availableOptions.map(([value, name]) => <MenuItem key={value} value={value}>{name}</MenuItem>)}
                </FormField>
                <FormField {...field('comment')} label="Комментарий" multiline minRows={3}
                  slotProps={{ htmlInput: { maxLength: 500 } }} />
                <FormControl error={Boolean(errors.consent)}>
                  <FormControlLabel label="Согласен на обработку данных" control={<Checkbox id="consent" required
                    checked={values.consent} onChange={(event) => changeField('consent', event.target.checked)}
                    slotProps={{ input: { 'aria-describedby': errors.consent ? 'consent-error' : undefined } }} />} />
                  {errors.consent && <FormHelperText id="consent-error">{errors.consent}</FormHelperText>}
                </FormControl>
              </Stack>
            </fieldset>
            <Button type="submit" variant="contained" disabled={busy} sx={{ alignSelf: 'flex-start' }}>
              {busy ? 'Проверяем…' : 'Отправить заявку'}
            </Button>
            {status === 'success' && <Alert severity="success">Заявка подготовлена. Это учебная форма, данные никуда не отправлены.</Alert>}
          </Stack>
          {fromCart && (
            <aside className="order-summary">
              <h2>Из корзины</h2>
              <ul>{items.map(({ product, quantity }) => <li key={product.id}>{product.title} × {quantity}</li>)}</ul>
              <strong>Итого {formatPrice(total)}</strong>
              <Button component={Link} to="/cart" sx={{ display: 'flex', mt: 1 }}>Изменить корзину</Button>
            </aside>
          )}
        </div>
      )}
    </>
  );
}
