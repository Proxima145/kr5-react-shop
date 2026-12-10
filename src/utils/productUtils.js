export const categories = {
  drinks: 'Кружки и чашки',
  table: 'Для стола',
  decor: 'Вазы и кувшины',
  sets: 'Наборы',
};

export const defaultFilters = {
  search: '',
  category: '',
  sort: '',
  inStock: false,
  maxPrice: '',
};

const rubles = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
});

export const formatPrice = (price) => rubles.format(price);
export const unitPrice = ({ price, discountPercent }) =>
  Math.round(price * (100 - discountPercent) / 100);
export const assetUrl = (file) => `${import.meta.env.BASE_URL}${file}`;

const searchText = (text) => text.toLocaleLowerCase('ru').replaceAll('ё', 'е');

export function getVisibleProducts(products, { search, category, sort, inStock, maxPrice }) {
  const query = searchText(search.trim());
  const filtered = products.filter((product) =>
    searchText(product.title).includes(query) &&
    (!category || product.category === category) &&
    (!inStock || product.isAvailable) &&
    (!maxPrice || unitPrice(product) <= Number(maxPrice))
  );

  if (sort === 'price-asc') filtered.sort((a, b) => unitPrice(a) - unitPrice(b));
  if (sort === 'price-desc') filtered.sort((a, b) => unitPrice(b) - unitPrice(a));
  if (sort === 'title') filtered.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  return filtered;
}
