import { Button, Card, CardActions, CardContent, Chip, IconButton, Typography } from '@mui/material';
import Favorite from '@mui/icons-material/Favorite';
import FavoriteBorder from '@mui/icons-material/FavoriteBorder';
import { Link } from 'react-router-dom';
import { categories } from '../utils/productUtils';
import { Price } from './Price';
import { ProductPhoto } from './ProductPhoto';

export function FavoriteButton({ product, saved, onToggle, className }) {
  return (
    <IconButton
      className={className}
      color="primary"
      aria-label={`Избранное: ${product.title}`}
      aria-pressed={saved}
      onClick={() => onToggle(product.id)}
    >
      {saved ? <Favorite /> : <FavoriteBorder />}
    </IconButton>
  );
}

export function CompareButton({ product, comparison, onToggle }) {
  const selected = comparison.includes(product.id);
  return (
    <Button
      variant={selected ? 'outlined' : 'text'}
      aria-label={`Сравнить: ${product.title}`}
      aria-pressed={selected}
      disabled={!selected && comparison.length >= 3}
      onClick={() => onToggle(product.id)}
    >
      {selected ? 'В сравнении' : 'Сравнить'}
    </Button>
  );
}

export function ProductCard({ product, saved, comparison, onToggleFavorite, onToggleCompare, onAdd }) {
  const path = `/catalog/${product.id}`;
  return (
    <Card component="article" className="product-card" variant="outlined">
      <div className="product-media">
        <Link to={path} aria-label={`Открыть товар: ${product.title}`}>
          <ProductPhoto product={product} />
        </Link>
        <FavoriteButton className="favorite-on-photo" product={product} saved={saved} onToggle={onToggleFavorite} />
      </div>
      <CardContent sx={{ flex: 1 }}>
        <Typography color="text.secondary" variant="body2">{categories[product.category]}</Typography>
        <Typography component="h2" className="card-title" sx={{ mt: 0.6 }}>
          <Link to={path}>{product.title}</Link>
        </Typography>
        <Typography color="text.secondary" variant="body2" sx={{ mt: 1 }}>{product.description}</Typography>
        <div className="card-meta">
          <Price product={product} />
          <Chip label={product.isAvailable ? 'В наличии' : 'Нет в наличии'} size="small"
            variant="outlined" color={product.isAvailable ? 'secondary' : 'default'} />
        </div>
      </CardContent>
      <CardActions sx={{ px: 2, pb: 2, pt: 0, flexWrap: 'wrap', gap: 1 }}>
        <Button component={Link} to={path}>Подробнее</Button>
        <Button variant="contained" disabled={!product.isAvailable} onClick={() => onAdd(product)}>В корзину</Button>
        <CompareButton product={product} comparison={comparison} onToggle={onToggleCompare} />
      </CardActions>
    </Card>
  );
}
