export const usesGoBackend = import.meta.env.MODE === 'go';

async function requestJson(url, options = {}) {
  const response = await fetch(url, options);
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw Object.assign(new Error(body?.error || 'Запрос не выполнен.'), {
      status: response.status,
      fields: body?.fields,
    });
  }
  return response.json();
}

export async function getProducts(options) {
  const url = usesGoBackend ? '/api/products' : `${import.meta.env.BASE_URL}products.json`;
  const products = await requestJson(url, options);
  if (!Array.isArray(products)) {
    throw new Error('Некорректный формат каталога.');
  }
  return products;
}

export async function getProductById(productId, options) {
  if (!usesGoBackend) {
    const products = await getProducts(options);
    return products.find((product) => String(product.id) === String(productId)) ?? null;
  }

  try {
    return await requestJson(`/api/products/${encodeURIComponent(productId)}`, options);
  } catch (error) {
    if (error.status === 404) return null;
    throw error;
  }
}

export function sendOrder(formData, cart, signal) {
  return requestJson('/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...formData, cart }),
    signal,
  });
}
