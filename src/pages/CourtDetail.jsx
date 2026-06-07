import { useParams, Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { COURTS } from "../data/courts";
import { usePlaceDetails } from "../hooks/useNominatim";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import ErrorMessage from "../components/ui/ErrorMessage";
import { typeLabel } from "../utils/formatters";

export default function CourtDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const court = COURTS.find((c) => c.id === Number(id));
  const { place, loading, error, fetchDetails } = usePlaceDetails();

  useEffect(() => {
    if (court) fetchDetails(court.lat, court.lng);
  }, [court?.id]);

  if (!court) {
    return (
      <div className="page">
        <ErrorMessage message="Pista no encontrada" />
        <Link to="/" className="btn-primary" style={{ marginTop: 16 }}>← Volver al listado</Link>
      </div>
    );
  }

  return (
    <div className="page page--detail">
      <div className="detail-hero">
        <img src={court.image} alt={court.name} className="detail-hero__img" />
        <div className="detail-hero__overlay">
          <button className="btn-back" onClick={() => navigate(-1)}>← Volver</button>
          <div className="detail-hero__badges">
            <span className={`court-badge court-badge--${court.type}`}>{typeLabel(court.type)}</span>
            <span className="court-badge court-badge--surface">🎾 {court.surface}</span>
          </div>
        </div>
      </div>

      <div className="detail-body">
        <div className="detail-main">
          <div className="detail-header">
            <div>
              <h1 className="detail-title">{court.name}</h1>
              <p className="detail-club">{court.club}</p>
            </div>
            <div className="detail-price-box">
              <span className="detail-price">{court.price}€</span>
              <small>por hora</small>
            </div>
          </div>

          <div className="detail-rating">
            <span className="rating-stars">{"⭐".repeat(Math.round(court.rating))}</span>
            <span className="rating-num">{court.rating}</span>
            <span className="rating-reviews">({court.reviews} valoraciones)</span>
          </div>

          <p className="detail-description">{court.description}</p>

          <div className="detail-section">
            <h2 className="detail-section-title">Instalaciones</h2>
            <div className="amenities-grid">
              {court.amenities.map((a) => (
                <span key={a} className="amenity-chip">✓ {a}</span>
              ))}
            </div>
          </div>

          <div className="detail-section">
            <h2 className="detail-section-title">Horarios disponibles hoy</h2>
            <div className="slots-grid">
              {court.availableSlots.map((slot) => (
                <Link
                  key={slot}
                  to={`/nueva-reserva?courtId=${court.id}&hora=${slot}`}
                  className="slot-btn"
                >
                  {slot}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="detail-sidebar">
          <div className="sidebar-card">
            <h3 className="sidebar-card__title">📍 Ubicación</h3>
            <p className="sidebar-card__addr">{court.address}</p>
            <p className="sidebar-card__zone">Zona: <strong>{court.zone}</strong></p>
            {loading && <LoadingSpinner message="Cargando detalles del lugar..." />}
            {error && <p className="detail-nominatim-error">No se pudo cargar info adicional</p>}
            {place && !loading && (
              <div className="nominatim-info">
                <p className="nominatim-barrio">
                  {place.address?.suburb || place.address?.neighbourhood || place.address?.district || ""}
                  {place.address?.suburb && ` · ${place.address.city || "Zaragoza"}`}
                </p>
                <a
                  href={`https://www.openstreetmap.org/?mlat=${court.lat}&mlon=${court.lng}#map=17/${court.lat}/${court.lng}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary btn-sm"
                >
                  Ver en mapa ↗
                </a>
              </div>
            )}
          </div>

          <Link
            to={`/nueva-reserva?courtId=${court.id}`}
            className="btn-primary btn-reservar"
          >
            🏓 Reservar esta pista
          </Link>
        </div>
      </div>
    </div>
  );
}
