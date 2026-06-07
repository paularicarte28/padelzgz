import { formatDate, formatDateTime } from "../../utils/formatters";

export default function ReservaCard({ reserva, onCancel }) {
  return (
    <div className="reserva-card">
      <div className="reserva-card__header">
        <div>
          <h3 className="reserva-card__court">{reserva.courtName}</h3>
          <p className="reserva-card__club">{reserva.clubName}</p>
        </div>
        <span className="reserva-card__price">{reserva.price}€</span>
      </div>
      <div className="reserva-card__details">
        <div className="reserva-detail">
          <span className="reserva-detail__label">📅 Fecha</span>
          <span className="reserva-detail__value">{formatDate(reserva.fecha)}</span>
        </div>
        <div className="reserva-detail">
          <span className="reserva-detail__label">🕐 Hora</span>
          <span className="reserva-detail__value">{reserva.hora}</span>
        </div>
        <div className="reserva-detail">
          <span className="reserva-detail__label">👤 Nombre</span>
          <span className="reserva-detail__value">{reserva.nombre}</span>
        </div>
        <div className="reserva-detail">
          <span className="reserva-detail__label">👥 Jugadores</span>
          <span className="reserva-detail__value">{reserva.jugadores}</span>
        </div>
      </div>
      <div className="reserva-card__footer">
        <span className="reserva-card__created">Reservada el {formatDateTime(reserva.creadaEn)}</span>
        <button className="btn-cancel" onClick={() => onCancel(reserva.id)}>
          Cancelar reserva
        </button>
      </div>
    </div>
  );
}
