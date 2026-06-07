import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useTheme } from "./hooks/useTheme";
import { useReservas } from "./hooks/useReservas";
import Navbar from "./components/layout/Navbar";
import Home from "./pages/Home";
import CourtDetail from "./pages/CourtDetail";
import NuevaReserva from "./pages/NuevaReserva";
import MisReservas from "./pages/MisReservas";
import Mapa from "./pages/Mapa";
import "./styles.css";

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { reservas } = useReservas();

  return (
    <BrowserRouter>
      <Navbar theme={theme} toggleTheme={toggleTheme} reservasCount={reservas.length} />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pistas/:id" element={<CourtDetail />} />
          <Route path="/nueva-reserva" element={<NuevaReserva />} />
          <Route path="/mis-reservas" element={<MisReservas />} />
          <Route path="/mapa" element={<Mapa />} />
        </Routes>
      </main>
      <footer className="footer">
        <p>© 2025 PadelZGZ · Reserva tu pista en Zaragoza</p>
      </footer>
    </BrowserRouter>
  );
}
