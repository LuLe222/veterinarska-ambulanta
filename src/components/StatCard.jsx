// Kartica s jednim brojem na početnoj stranici (npr. broj pacijenata).
import Icon from "./Icon.jsx";

export default function StatCard({ label, value, hint, icon }) {
  return (
    <div className="stat-card">
      <span className="stat-card__icon">
        <Icon name={icon} size={20} />
      </span>
      <div>
        <p className="stat-card__label">{label}</p>
        <p className="stat-card__value">{value}</p>
        {hint && <p className="stat-card__hint">{hint}</p>}
      </div>
    </div>
  );
}
