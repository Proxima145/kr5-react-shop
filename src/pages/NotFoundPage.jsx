import { Button } from '@mui/material';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="empty-page">
      <h1 className="page-title">404. Страница не найдена</h1>
      <Button component={Link} to="/" variant="contained">На главную</Button>
    </section>
  );
}
