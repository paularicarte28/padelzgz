import { useState } from "react";

export function useNominatim() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const search = async (query) => {
    if (!query || query.length < 3) {
      setResults([]);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          query + " Zaragoza"
        )}&limit=5&countrycodes=es`,
        { headers: { "Accept-Language": "es" } }
      );
      if (!res.ok) throw new Error("Error en la búsqueda");
      const data = await res.json();
      setResults(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return { results, loading, error, search };
}

// Hook para obtener detalles de lugar por ID de Nominatim
export function usePlaceDetails() {
  const [place, setPlace] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchDetails = async (lat, lng) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=16&addressdetails=1`,
        { headers: { "Accept-Language": "es" } }
      );
      if (!res.ok) throw new Error("Error al obtener detalles");
      const data = await res.json();
      setPlace(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return { place, loading, error, fetchDetails };
}
