import { useState, useMemo } from "react";
import { COURTS } from "../data/courts";
import CourtCard from "../components/ui/CourtCard";
import SearchBar from "../components/ui/SearchBar";
import WeatherBanner from "../components/ui/WeatherBanner";

const DEFAULT_FILTERS = {
  text: "",
  zone: "Todas",
  type: "Todos",
  surface: "Todas",
  maxPrice: 20,
  sortBy: "rating",
};

export default function Home() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const filtered = useMemo(() => {
    let result = COURTS.filter((c) => {
      const txt = filters.text.toLowerCase();
      const matchText =
        !txt ||
        c.name.toLowerCase().includes(txt) ||
        c.club.toLowerCase().includes(txt) ||
        c.zone.toLowerCase().includes(txt);
      const matchZone = filters.zone === "Todas" || c.zone === filters.zone;
      const matchType = filters.type === "Todos" || c.type === filters.type;
      const matchSurface = filters.surface === "Todas" || c.surface === filters.surface;
      const matchPrice = c.price <= filters.maxPrice;
      return matchText && matchZone && matchType && matchSurface && matchPrice;
    });

    switch (filters.sortBy) {
      case "price-asc": result.sort((a, b) => a.price - b.price); break;
      case "price-desc": result.sort((a, b) => b.price - a.price); break;
      case "name": result.sort((a, b) => a.name.localeCompare(b.name)); break;
      default: result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [filters]);

  return (
    <div className="page">
      <WeatherBanner />
      <div className="page-header">
        <h1 className="page-title">Pistas de Padel en Zaragoza</h1>
        <p className="page-subtitle">Encuentra y reserva tu pista favorita en la ciudad</p>
      </div>
      <SearchBar
        filters={filters}
        setFilters={setFilters}
        total={COURTS.length}
        shown={filtered.length}
      />
      {filtered.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">🎾</span>
          <h3>No hay pistas disponibles</h3>
          <p>Prueba a ajustar los filtros de búsqueda</p>
          <button className="btn-primary" onClick={() => setFilters(DEFAULT_FILTERS)}>
            Limpiar filtros
          </button>
        </div>
      ) : (
        <div className="courts-grid">
          {filtered.map((court) => (
            <CourtCard key={court.id} court={court} />
          ))}
        </div>
      )}
    </div>
  );
}
