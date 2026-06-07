import { Link } from "react-router-dom";
import { typeLabel } from "../../utils/formatters";

export default function CourtCard({ court }) {
  return (
    <Link to={`/pistas/${court.id}`} className="court-card">
      <div className="court-card__img-wrap">
        <img src={court.image} alt={court.name} className="court-card__img" loading="lazy" />
        <span className={`court-badge court-badge--${court.type}`}>{typeLabel(court.type)}</span>
      </div>
      <div className="court-card__body">
        <div className="court-card__header">
          <h3 className="court-card__name">{court.name}</h3>
          <span className="court-card__price">{court.price}€<small>/h</small></span>
        </div>
        <p className="court-card__club">{court.club}</p>
        <div className="court-card__meta">
          <span className="court-card__zone">📍 {court.zone}</span>
          <span className="court-card__rating">
            ⭐ {court.rating} <small>({court.reviews})</small>
          </span>
        </div>
        <div className="court-card__surface">
          <span className="surface-tag">🎾 {court.surface}</span>
        </div>
        <div className="court-card__slots">
          {court.availableSlots.slice(0, 3).map((slot) => (
            <span key={slot} className="slot-chip">{slot}</span>
          ))}
          {court.availableSlots.length > 3 && (
            <span className="slot-chip slot-chip--more">+{court.availableSlots.length - 3} más</span>
          )}
        </div>
      </div>
    </Link>
  );
}
