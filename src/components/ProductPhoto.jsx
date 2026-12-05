import { assetUrl } from '../utils/productUtils';

export function ProductPhoto({ product, eager = false }) {
  const srcSet = product.responsiveImage
    .split(', ')
    .filter(Boolean)
    .map((entry) => assetUrl(entry))
    .join(', ');
  return (
    <img
      className="product-photo"
      src={assetUrl(product.image)}
      srcSet={srcSet || undefined}
      sizes={srcSet ? (eager ? '(min-width: 760px) 50vw, 100vw' : '(min-width: 1000px) 33vw, (min-width: 640px) 50vw, 100vw') : undefined}
      alt={product.alt}
      loading={eager ? 'eager' : 'lazy'}
      width="510"
      height="510"
    />
  );
}
