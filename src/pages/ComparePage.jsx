import { Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { Link } from 'react-router-dom';
import { useProductData } from '../api/useProductData';
import { LoadFeedback } from '../components/LoadFeedback';
import { Price } from '../components/Price';
import { categories } from '../utils/productUtils';

const attributes = [
  ['Цена', (product) => <Price product={product} />],
  ['Категория', ({ category }) => categories[category]],
  ['Рейтинг', ({ rating }) => `${rating.toLocaleString('ru-RU')} из 5`],
  ['Наличие', ({ isAvailable }) => isAvailable ? 'В наличии' : 'Нет в наличии'],
  ['Описание', ({ description }) => description],
];

export function ComparePage({ comparison, toggleCompare }) {
  const { data, loading, error, retry } = useProductData();
  const products = comparison.map((id) => data?.find((product) => product.id === id)).filter(Boolean);

  return (
    <>
      <h1 className="page-title">Сравнение товаров</h1>
      {comparison.length > 0 && (loading || error) ? (
        <LoadFeedback loading={loading} retry={retry} />
      ) : products.length > 0 ? (
        <>
          <p>Выбрано {products.length} из 3. Добавить или убрать изделие можно прямо в каталоге.</p>
          <TableContainer component={Paper} variant="outlined" className="compare-table"
            role="region" aria-label="Характеристики выбранных изделий" tabIndex={0}>
            <Table aria-label="Сравнение изделий">
              <TableHead>
                <TableRow>
                  <TableCell scope="col">Характеристика</TableCell>
                  {products.map((product) => (
                    <TableCell key={product.id} scope="col">
                      <Link to={`/catalog/${product.id}`}>{product.title}</Link>
                      <Button className="compare-remove" onClick={() => toggleCompare(product.id)}
                        aria-label={`Убрать из сравнения: ${product.title}`}>Убрать</Button>
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {attributes.map(([label, display]) => (
                  <TableRow key={label}>
                    <TableCell component="th" scope="row">{label}</TableCell>
                    {products.map((product) => <TableCell key={product.id}>{display(product)}</TableCell>)}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </>
      ) : <p>Выбери до трёх изделий в каталоге, чтобы сравнить их характеристики.</p>}
      <Button component={Link} to="/catalog" variant="outlined">Перейти в каталог</Button>
    </>
  );
}
