import { useState } from "react";
import { Link } from "react-router-dom";
import { COURTS } from "../data/courts";
import { useNominatim } from "../hooks/useNominatim";
import LoadingSpinner from "../components/ui/LoadingSpinner";

export default function Mapa() {
  const [selected, setSelected] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const { results, loading, error, search } = useNominatim();

  const handleSearch = (e) => {
    const val = e.target.value;
    setSearchQuery(val);
    search(val);
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Mapa de Pistas</h1>
        <p className="page-subtitle">Localiza los clubes de padel en Zaragoza</p>
      </div>

      {/* Buscador Nominatim */}
      <div className="mapa-search">
        <input
          type="text"
          className="form-input"
          placeholder="Buscar zona o dirección en Zaragoza..."
          value={searchQuery}
          onChange={handleSearch}
        />
        {loading && <LoadingSpinner message="Buscando..." />}
        {error && <p className="form-error">{error}</p>}
        {results.length > 0 && (
          <ul className="nominatim-results">
            {results.map((r) => (
              <li key={r.place_id} className="nominatim-result-item">
                <span>📍</span> {r.display_name}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mapa-layout">
        {/* Lista de pistas */}
        <div className="mapa-list">
          <h3 className="mapa-list__title">Clubes ({COURTS.length} pistas)</h3>
          {COURTS.map((court) => (
            <button
              key={court.id}
              className={`mapa-list-item${selected?.id === court.id ? " mapa-list-item--active" : ""}`}
              onClick={() => setSelected(court)}
            >
              <img src={court.image} alt={court.name} className="mapa-list-item__img" />
              <div className="mapa-list-item__info">
                <strong>{court.name}</strong>
                <span>{court.club}</span>
                <span className="mapa-list-item__zone">📍 {court.zone} · {court.price}€/h</span>
              </div>
            </button>
          ))}
        </div>

        {/* Mapa embed OpenStreetMap */}
        <div className="mapa-embed-wrap">
          {selected ? (
            <>
              <iframe
                key={selected.id}
                title={`Mapa ${selected.name}`}
                className="mapa-iframe"
                src={`https://www.openstreetmap.org/export/embed.html?bbox=${selected.lng - 0.01},${selected.lat - 0.005},${selected.lng + 0.01},${selected.lat + 0.005}&layer=mapnik&marker=${selected.lat},${selected.lng}`}
                loading="lazy"
              />
              <div className="mapa-detail-card">
                <h3>{selected.name}</h3>
                <p>{selected.address}</p>
                <p>⭐ {selected.rating} · {selected.price}€/h</p>
                <div className="mapa-detail-actions">
                  <Link to={`/pistas/${selected.id}`} className="btn-secondary btn-sm">Ver detalle</Link>
                  <Link to={`/nueva-reserva?courtId=${selected.id}`} className="btn-primary btn-sm">Reservar</Link>
                </div>
              </div>
            </>
          ) : (
            <div className="mapa-placeholder">
              <iframe
                title="Zaragoza mapa"
                className="mapa-iframe"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-0.9500,41.6200,-0.8300,41.6900&layer=mapnik"
                loading="lazy"
              />
              <div className="mapa-hint">
                <span>👈</span> Selecciona una pista para ver su ubicación exacta
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
