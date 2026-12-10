export function LoadFeedback({ loading, retry }) {
  if (loading) return <p role="status">Загружаем товары…</p>;
  return <div role="alert">Не удалось загрузить товары. <button onClick={retry}>Повторить</button></div>;
}
