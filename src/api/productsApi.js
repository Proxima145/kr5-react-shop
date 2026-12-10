async function requestJson(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) throw new Error('Не удалось загрузить каталог.');
  return response.json();
}

export async function getProducts(options) {
  const products = await requestJson(`${import.meta.env.BASE_URL}products.json`, options);
  if (!Array.isArray(products)) throw new Error('Некорректный формат каталога.');
  return products;
}

export async function getProductById(productId, options) {
  const products = await getProducts(options);
  return products.find(({ id }) => String(id) === String(productId)) ?? null;
}
