import { useState, useEffect } from "react";

const KEY = "padelzgz-reservas";

export function useReservas() {
  const [reservas, setReservas] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(reservas));
  }, [reservas]);

  const addReserva = (reserva) => {
    const nueva = { ...reserva, id: Date.now(), creadaEn: new Date().toISOString() };
    setReservas((prev) => [nueva, ...prev]);
    return nueva;
  };

  const cancelReserva = (id) => {
    setReservas((prev) => prev.filter((r) => r.id !== id));
  };

  const hasReserva = (courtId, fecha, hora) => {
    return reservas.some(
      (r) => r.courtId === courtId && r.fecha === fecha && r.hora === hora
    );
  };

  return { reservas, addReserva, cancelReserva, hasReserva };
}
