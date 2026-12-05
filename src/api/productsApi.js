export async function getProducts({ signal } = {}) {
  const response = await fetch(`${import.meta.env.BASE_URL}products.json`, { signal });
  if (!response.ok) {
    throw new Error('Не удалось загрузить каталог.');
  }

  const products = await response.json();
  if (!Array.isArray(products)) {
    throw new Error('Некорректный формат каталога.');
  }
  return products;
}

export async function getProductById(productId, options) {
  const products = await getProducts(options);
  return products.find((product) => String(product.id) === String(productId)) ?? null;
}
