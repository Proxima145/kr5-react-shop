import { Button, Card, CardActions, CardContent, Chip, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import { categories } from '../utils/productUtils';
import { Price } from './Price';
import { ProductPhoto } from './ProductPhoto';

export function ProductCard({ product, onAdd }) {
  return <Card component="article" className="product-card" variant="outlined">
    <ProductPhoto product={product} />
    <CardContent>
      <Typography color="text.secondary">{categories[product.category]}</Typography>
      <Typography component="h2"><Link to={`/catalog/${product.id}`}>{product.title}</Link></Typography>
      <p>{product.description}</p><Price product={product} />
      <Chip size="small" sx={{ mt: 1 }} label={product.isAvailable ? 'В наличии' : 'Нет в наличии'} />
    </CardContent>
    <CardActions><Button variant="contained" disabled={!product.isAvailable} onClick={() => onAdd(product)}>Добавить</Button></CardActions>
  </Card>;
}
