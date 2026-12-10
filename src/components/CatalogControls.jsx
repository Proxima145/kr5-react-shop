import { categories } from '../utils/productUtils';

export function CatalogControls({ searchQuery, selectedCategory, sortType, onSearch, onCategory, onSort }) {
  return <div className="controls">
    <label>Поиск по названию<input value={searchQuery} onChange={(event) => onSearch(event.target.value)} /></label>
    <label>Категория<select value={selectedCategory} onChange={(event) => onCategory(event.target.value)}>
      <option value="">Все категории</option>
      {Object.entries(categories).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
    </select></label>
    <label>Сортировка<select value={sortType} onChange={(event) => onSort(event.target.value)}>
      <option value="">По умолчанию</option><option value="price-asc">Сначала дешевле</option>
      <option value="price-desc">Сначала дороже</option><option value="title">По названию</option>
    </select></label>
  </div>;
}
