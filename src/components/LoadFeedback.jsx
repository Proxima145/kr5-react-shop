import { Alert, Button, LinearProgress } from '@mui/material';

export function LoadFeedback({ loading, retry }) {
  if (loading) return <LinearProgress aria-label="Загружаем товары" />;
  return <Alert severity="error" action={<Button onClick={retry}>Повторить</Button>}>Не удалось загрузить товары.</Alert>;
}
