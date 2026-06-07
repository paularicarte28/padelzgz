import { ZONES, TYPES, SURFACES } from "../../data/courts";

export default function SearchBar({ filters, setFilters, total, shown }) {
  const update = (key, value) => setFilters((f) => ({ ...f, [key]: value }));

  return (
    <div className="searchbar">
      <div className="searchbar__top">
        <div className="searchbar__input-wrap">
          <span className="searchbar__icon">🔍</span>
          <input
            className="searchbar__input"
            type="text"
            placeholder="Buscar por nombre, club o zona..."
            value={filters.text}
            onChange={(e) => update("text", e.target.value)}
          />
          {filters.text && (
            <button className="searchbar__clear" onClick={() => update("text", "")}>✕</button>
          )}
        </div>
        <div className="searchbar__sort">
          <select
            className="filter-select"
            value={filters.sortBy}
            onChange={(e) => update("sortBy", e.target.value)}
          >
            <option value="rating">Mejor valoradas</option>
            <option value="price-asc">Precio ↑</option>
            <option value="price-desc">Precio ↓</option>
            <option value="name">Nombre A-Z</option>
          </select>
        </div>
      </div>
      <div className="searchbar__filters">
        <div className="filter-group">
          <label className="filter-label">Zona</label>
          <select className="filter-select" value={filters.zone} onChange={(e) => update("zone", e.target.value)}>
            {ZONES.map((z) => <option key={z} value={z}>{z}</option>)}
          </select>
        </div>
        <div className="filter-group">
          <label className="filter-label">Tipo</label>
          <select className="filter-select" value={filters.type} onChange={(e) => update("type", e.target.value)}>
            {TYPES.map((t) => <option key={t} value={t}>{t === "indoor" ? "Cubierta" : t === "outdoor" ? "Exterior" : "Todos"}</option>)}
          </select>
        </div>
        <div className="filter-group">
          <label className="filter-label">Superficie</label>
          <select className="filter-select" value={filters.surface} onChange={(e) => update("surface", e.target.value)}>
            {SURFACES.map((s) => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
          </select>
        </div>
        <div className="filter-group">
          <label className="filter-label">Precio máx.</label>
          <input
            type="range" min={8} max={20} step={1}
            value={filters.maxPrice}
            className="filter-range"
            onChange={(e) => update("maxPrice", Number(e.target.value))}
          />
          <span className="filter-range-val">{filters.maxPrice}€</span>
        </div>
      </div>
      <div className="searchbar__results-info">
        {shown === 0
          ? <span className="results-empty">⚠ No se encontraron pistas con esos filtros</span>
          : <span className="results-count">Mostrando <strong>{shown}</strong> de <strong>{total}</strong> pistas</span>
        }
      </div>
    </div>
  );
}
