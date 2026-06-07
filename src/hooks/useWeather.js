import { useState, useEffect } from "react";

// Coordenadas de Zaragoza
const ZGZ_LAT = 41.6488;
const ZGZ_LNG = -0.8891;

export function useWeather() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${ZGZ_LAT}&longitude=${ZGZ_LNG}&current=temperature_2m,weathercode,windspeed_10m,relative_humidity_2m&hourly=temperature_2m&forecast_days=1&timezone=Europe%2FMadrid`
        );
        if (!res.ok) throw new Error("Error al obtener el tiempo");
        const data = await res.json();
        setWeather({
          temp: Math.round(data.current.temperature_2m),
          windspeed: Math.round(data.current.windspeed_10m),
          humidity: data.current.relative_humidity_2m,
          code: data.current.weathercode,
          label: getWeatherLabel(data.current.weathercode),
          icon: getWeatherIcon(data.current.weathercode),
          playable: isPlayable(data.current.weathercode, data.current.windspeed_10m),
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchWeather();
  }, []);

  return { weather, loading, error };
}

function getWeatherLabel(code) {
  if (code === 0) return "Despejado";
  if (code <= 2) return "Parcialmente nublado";
  if (code <= 3) return "Nublado";
  if (code <= 49) return "Niebla";
  if (code <= 59) return "Llovizna";
  if (code <= 69) return "Lluvia";
  if (code <= 79) return "Nieve";
  if (code <= 82) return "Chubascos";
  if (code <= 99) return "Tormenta";
  return "Variable";
}

function getWeatherIcon(code) {
  if (code === 0) return "☀️";
  if (code <= 2) return "⛅";
  if (code <= 3) return "☁️";
  if (code <= 49) return "🌫️";
  if (code <= 69) return "🌧️";
  if (code <= 79) return "❄️";
  if (code <= 82) return "🌦️";
  return "⛈️";
}

function isPlayable(code, wind) {
  return code <= 3 && wind < 40;
}
