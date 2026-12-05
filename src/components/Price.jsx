import { formatPrice, unitPrice } from '../utils/productUtils';

export function Price({ product }) {
  return (
    <span className="price">
      <strong>{formatPrice(unitPrice(product))}</strong>
      {product.discountPercent > 0 && <del>{formatPrice(product.price)}</del>}
    </span>
  );
}
