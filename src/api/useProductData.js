import { useEffect, useState } from 'react';
import { getProductById, getProducts } from './productsApi';

export function useProductData(productId) {
  const [revision, setRevision] = useState(0);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const options = { signal: controller.signal };
    const request = productId === undefined
      ? getProducts(options)
      : getProductById(productId, options);

    request.then((data) => {
      if (!controller.signal.aborted) {
        setResult({ productId, revision, data, error: false });
      }
    }).catch(() => {
      if (!controller.signal.aborted) {
        setResult({ productId, revision, data: null, error: true });
      }
    });

    return () => controller.abort();
  }, [productId, revision]);

  const current = result?.productId === productId && result?.revision === revision
    ? result
    : null;

  return {
    data: current?.data ?? null,
    loading: !current,
    error: current?.error ?? false,
    retry: () => setRevision((value) => value + 1),
  };
}
