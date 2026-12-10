export function Header({ addedCount }) {
  return <header className="topbar"><strong className="brand">Слой.</strong>
    <span aria-live="polite">Добавлено: {addedCount}</span>
  </header>;
}
