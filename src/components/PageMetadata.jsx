import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { assetUrl, unitPrice } from '../utils/productUtils';

const pages = {
  '/': ['Слой — магазин керамики', 'Кружки, тарелки, вазы и наборы из керамики ручной работы.'],
  '/cart': ['Корзина', 'Список выбранных изделий и итог заказа.'],
  '/order': ['Заявка', 'Оставить заявку на изделия магазина «Слой».'],
  '/favorites': ['Избранное', 'Сохранённые изделия из керамики.'],
  '/compare': ['Сравнение товаров', 'Сравнение цены и характеристик изделий из керамики.'],
};

export function RouteMetadata() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/$/, '') || '/';
  if (/^\/catalog(?:\/[^/]+|\/category\/[^/]+)?$/.test(path)) return null;

  const [title, description] = Object.hasOwn(pages, path)
    ? pages[path]
    : ['Страница не найдена', 'Вернитесь в каталог магазина керамики «Слой».'];
  return <PageMetadata title={title} description={description} indexable={path === '/'} />;
}

export function PageMetadata({ title, description, product, indexable = true }) {
  const { pathname } = useLocation();
  useEffect(() => {
    const fullTitle = title === pages['/'][0] ? title : `${title} — Слой`;
    const site = import.meta.env.VITE_SITE_URL?.replace(/\/+$/, '');
    const publicUrl = site && new URL(pathname.replace(/^\//, ''), `${site}/`).href;
    const imagePath = product?.image ?? 'images/hero-1080.webp';
    const image = new URL(imagePath, site ? `${site}/` : new URL(assetUrl(''), window.location.origin)).href;
    document.title = fullTitle;
    document.querySelector('meta[name="description"]').content = description;
    document.querySelector('meta[name="robots"]').content = indexable ? 'index, follow' : 'noindex, follow';
    document.querySelector('meta[property="og:title"]').content = fullTitle;
    document.querySelector('meta[property="og:description"]').content = description;
    document.querySelector('meta[property="og:image"]').content = image;
    let canonical;
    if (publicUrl && indexable) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      canonical.href = publicUrl;
      document.head.append(canonical);
    }

    let schema;
    if (product) {
      schema = document.createElement('script');
      schema.type = 'application/ld+json';
      schema.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.title,
        description,
        image,
        sku: String(product.id),
        offers: {
          '@type': 'Offer',
          price: unitPrice(product),
          priceCurrency: 'RUB',
          availability: `https://schema.org/${product.isAvailable ? 'InStock' : 'OutOfStock'}`,
          ...(publicUrl ? { url: publicUrl } : {}),
        },
      });
      document.head.append(schema);
    }
    return () => {
      canonical?.remove();
      schema?.remove();
    };
  }, [title, description, product, indexable, pathname]);

  return null;
}
