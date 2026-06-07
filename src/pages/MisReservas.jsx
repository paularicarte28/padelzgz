import { Link } from "react-router-dom";
import { useReservas } from "../hooks/useReservas";
import ReservaCard from "../components/ui/ReservaCard";

export default function MisReservas() {
  const { reservas, cancelReserva } = useReservas();

  const handleCancel = (id) => {
    if (window.confirm("¿Seguro que quieres cancelar esta reserva?")) {
      cancelReserva(id);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Mis Reservas</h1>
        <p className="page-subtitle">
          {reservas.length === 0
            ? "Aún no tienes reservas"
            : `Tienes ${reservas.length} reserva${reservas.length !== 1 ? "s" : ""} activa${reservas.length !== 1 ? "s" : ""}`}
        </p>
      </div>

      {reservas.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">📋</span>
          <h3>Sin reservas todavía</h3>
          <p>Busca una pista y haz tu primera reserva</p>
          <Link to="/" className="btn-primary">Ver pistas disponibles</Link>
        </div>
      ) : (
        <>
          <div className="reservas-feedback">
            <span className="results-count">
              Mostrando <strong>{reservas.length}</strong> reserva{reservas.length !== 1 ? "s" : ""}
            </span>
          </div>
          <div className="reservas-list">
            {reservas.map((r) => (
              <ReservaCard key={r.id} reserva={r} onCancel={handleCancel} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
