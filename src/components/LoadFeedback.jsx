import { Alert, Button, Skeleton } from '@mui/material';

export function LoadFeedback({ loading, retry, skeletonCount = 1 }) {
  if (!loading) {
    return <Alert severity="error" action={<Button onClick={retry}>Повторить</Button>}>Не удалось загрузить товары.</Alert>;
  }

  return (
    <div role="status" aria-label="Загрузка товаров" className={skeletonCount > 1 ? 'product-grid' : undefined}>
      {Array.from({ length: skeletonCount }, (_, index) => (
        <Skeleton key={index} variant="rounded" width="100%" height={280} />
      ))}
    </div>
  );
}
