export const emptyOrder = {
  name: '',
  email: '',
  phone: '',
  product: '',
  comment: '',
  consent: false,
};

export function normalizeDraft(value) {
  if (!value || typeof value !== 'object') return emptyOrder;
  return {
    name: typeof value.name === 'string' ? value.name.slice(0, 80) : '',
    email: typeof value.email === 'string' ? value.email.slice(0, 254) : '',
    phone: typeof value.phone === 'string' ? value.phone.slice(0, 24) : '',
    product: typeof value.product === 'string' ? value.product : '',
    comment: typeof value.comment === 'string' ? value.comment.slice(0, 500) : '',
    consent: value.consent === true,
  };
}

export function validateOrder(values, allowedProducts) {
  const errors = {};
  if (!/^\p{L}[\p{L}\p{M} .'-]{1,79}$/u.test(values.name.trim())) {
    errors.name = 'Введи имя, минимум две буквы.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Введи e-mail, например name@example.com.';
  }
  const phone = values.phone.trim();
  if (!/^[+\d\s()-]+$/.test(phone) || !/^[78]\d{10}$/.test(phone.replace(/\D/g, ''))) {
    errors.phone = 'Укажи российский номер из 11 цифр, начиная с +7 или 8.';
  }
  if (!allowedProducts.includes(values.product)) errors.product = 'Выбери изделие или тему.';
  if (!values.consent) errors.consent = 'Подтверди согласие.';
  return errors;
}
