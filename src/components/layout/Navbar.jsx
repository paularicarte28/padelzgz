import { Link, useLocation } from "react-router-dom";

export default function Navbar({ theme, toggleTheme, reservasCount }) {
  const { pathname } = useLocation();

  const links = [
    { to: "/", label: "Pistas" },
    { to: "/mapa", label: "Mapa" },
    { to: "/mis-reservas", label: `Mis Reservas${reservasCount > 0 ? ` (${reservasCount})` : ""}` },
    { to: "/nueva-reserva", label: "Reservar" },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="navbar-logo"></span>
          <span className="navbar-title">PadelZGZ</span>
        </Link>
        <div className="navbar-links">
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`nav-link${pathname === to ? " nav-link--active" : ""}`}
            >
              {label}
            </Link>
          ))}
        </div>
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label="Cambiar tema"
          title={theme === "dark" ? "Modo claro" : "Modo oscuro"}
        >
          {theme === "dark" ? "☀️" : "🌙"}
        </button>
      </div>
    </nav>
  );
}
