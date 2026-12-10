import { Button, Checkbox, FormControl, FormControlLabel, InputLabel, MenuItem, Select, TextField } from '@mui/material';
import { categories, formatPrice } from '../utils/productUtils';

export function CatalogControls({ filters, onChange, onReset, showCategory }) {
  return (
    <div className="catalog-controls">
      <TextField id="catalog-search" label="Поиск по названию" value={filters.search}
        onChange={(event) => onChange('search', event.target.value)} />
      {showCategory && <FormControl size="small">
        <InputLabel id="category-label">Категория</InputLabel>
        <Select id="category" labelId="category-label" label="Категория" value={filters.category}
          onChange={(event) => onChange('category', event.target.value)}>
          <MenuItem value="">Все категории</MenuItem>
          {Object.entries(categories).map(([id, name]) => <MenuItem key={id} value={id}>{name}</MenuItem>)}
        </Select>
      </FormControl>}
      <FormControl size="small">
        <InputLabel id="sort-label">Сортировка</InputLabel>
        <Select id="sort" labelId="sort-label" label="Сортировка" value={filters.sort}
          onChange={(event) => onChange('sort', event.target.value)}>
          <MenuItem value="">По умолчанию</MenuItem>
          <MenuItem value="price-asc">Сначала дешевле</MenuItem>
          <MenuItem value="price-desc">Сначала дороже</MenuItem>
          <MenuItem value="title">По названию</MenuItem>
        </Select>
      </FormControl>
      <FormControl size="small">
        <InputLabel id="budget-label">Бюджет</InputLabel>
        <Select id="budget" labelId="budget-label" label="Бюджет" value={filters.maxPrice}
          onChange={(event) => onChange('maxPrice', event.target.value)}>
          <MenuItem value="">Любая цена</MenuItem>
          {[1500, 2000, 2500, 3000].map((amount) =>
            <MenuItem key={amount} value={String(amount)}>До {formatPrice(amount)}</MenuItem>)}
        </Select>
      </FormControl>
      <div className="filter-actions">
        <FormControlLabel label="В наличии" control={<Checkbox checked={filters.inStock}
          onChange={(event) => onChange('inStock', event.target.checked)} />} />
        <Button onClick={onReset}>Сбросить</Button>
      </div>
    </div>
  );
}
