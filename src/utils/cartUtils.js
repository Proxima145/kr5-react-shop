import { unitPrice } from './productUtils';

export const emptyCart = {};
export const emptyFavorites = [];
export const promoCode = 'SLOY10';
export const maxQuantity = 99;

export function normalizeCart(stored) {
  if (!stored || typeof stored !== 'object' || Array.isArray(stored)) return emptyCart;
  return Object.fromEntries(Object.entries(stored).filter(([id, quantity]) =>
    /^\d+$/.test(id) && Number.isInteger(quantity) && quantity > 0 && quantity <= maxQuantity
  ));
}

export function normalizeFavorites(stored) {
  return Array.isArray(stored)
    ? [...new Set(stored.filter((id) => Number.isInteger(id) && id > 0))]
    : emptyFavorites;
}

export function cartSummary(products, cart, promo) {
  const items = products
    .filter((product) => product.isAvailable && cart[product.id])
    .map((product) => ({ product, quantity: cart[product.id] }));

  const subtotal = items.reduce((sum, { product, quantity }) => sum + unitPrice(product) * quantity, 0);
  const discount = promo === promoCode ? Math.round(subtotal * 0.1) : 0;
  return { items, subtotal, discount, total: subtotal - discount };
}
