import { FormControl, InputLabel, MenuItem, Select, TextField } from '@mui/material';
import { categories } from '../utils/productUtils';

export function CatalogControls({ searchQuery, selectedCategory, sortType, onSearch, onCategory, onSort }) {
  return <div className="controls">
    <TextField id="search" label="Поиск по названию" value={searchQuery} onChange={(event) => onSearch(event.target.value)} />
    <FormControl size="small">
      <InputLabel id="category-label">Категория</InputLabel>
      <Select labelId="category-label" label="Категория" value={selectedCategory} onChange={(event) => onCategory(event.target.value)}>
        <MenuItem value="">Все категории</MenuItem>
        {Object.entries(categories).map(([id, name]) => <MenuItem key={id} value={id}>{name}</MenuItem>)}
      </Select>
    </FormControl>
    <FormControl size="small">
      <InputLabel id="sort-label">Сортировка</InputLabel>
      <Select labelId="sort-label" label="Сортировка" value={sortType} onChange={(event) => onSort(event.target.value)}>
        <MenuItem value="">По умолчанию</MenuItem><MenuItem value="price-asc">Сначала дешевле</MenuItem>
        <MenuItem value="price-desc">Сначала дороже</MenuItem><MenuItem value="title">По названию</MenuItem>
      </Select>
    </FormControl>
  </div>;
}
