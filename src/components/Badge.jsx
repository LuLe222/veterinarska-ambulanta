// Mala oznaka (vrsta životinje, status pregleda). tone određuje boju: neutral, teal, amber, rose, blue.
export default function Badge({ tone = "neutral", children }) {
  return <span className={`badge badge--${tone}`}>{children}</span>;
}
