// Popis svojstava zapisa u obliku "oznaka: vrijednost" (semantički <dl>).
// items: [{ label, value }] — oznaka je jedinstvena unutar popisa pa služi kao key.
export default function DetailList({ items }) {
  return (
    <dl className="detail-list">
      {items.map(({ label, value }) => (
        <div key={label} className="detail-list__item">
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
