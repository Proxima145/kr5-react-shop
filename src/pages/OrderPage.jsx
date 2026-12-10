import { useEffect, useState } from 'react';
import { Alert, Button, Checkbox, FormControl, FormControlLabel, FormHelperText } from '@mui/material';
import { FormField } from '../components/FormField';
import { emptyOrder, normalizeDraft, validateOrderForm } from '../utils/formValidation';
import { useStoredState } from '../utils/useStoredState';

export function OrderPage({ products, initialProduct = '' }) {
  const [formData, setFormData] = useStoredState('sloy-practice-order', emptyOrder, normalizeDraft);
  const [errors, setErrors] = useState({});
  const [complete, setComplete] = useState(false);
  const options = products.map(({ id, title }) => [String(id), title]);

  useEffect(() => {
    if (initialProduct) setFormData((current) => ({ ...current, product: initialProduct }));
  }, [initialProduct, setFormData]);

  function handleFieldChange(name, value) {
    setFormData((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setComplete(false);
  }

  function submitOrder(event) {
    event.preventDefault();
    const problems = validateOrderForm(formData, options.map(([id]) => id));
    setErrors(problems);
    if (Object.keys(problems).length) return;
    setFormData(emptyOrder);
    setComplete(true);
  }

  const field = (id) => ({ id, error: errors[id], value: formData[id], onChange: handleFieldChange });
  return <section id="order">
    <h1>Заявка</h1>
    <form className="order-form" noValidate onSubmit={submitOrder}>
      <FormField {...field('name')} label="Имя" autoComplete="name" required maxLength={80} />
      <FormField {...field('email')} label="E-mail" type="email" autoComplete="email" required maxLength={254} />
      <FormField {...field('phone')} label="Телефон" type="tel" autoComplete="tel" required maxLength={24} />
      <FormField {...field('product')} label="Изделие" options={options} required />
      <FormField {...field('comment')} label="Комментарий" multiline maxLength={500} />
      <FormControl error={Boolean(errors.consent)}>
        <FormControlLabel label="Согласен на обработку данных" control={<Checkbox id="consent"
          checked={formData.consent} onChange={(event) => handleFieldChange('consent', event.target.checked)}
          slotProps={{ input: { 'aria-describedby': errors.consent ? 'consent-error' : undefined } }} />} />
        {errors.consent && <FormHelperText id="consent-error">{errors.consent}</FormHelperText>}
      </FormControl>
      <Button type="submit" variant="contained">Подготовить заявку</Button>
      {complete && <Alert severity="success">Учебная заявка подготовлена.</Alert>}
    </form>
  </section>;
}
