import { useWeather } from "../../hooks/useWeather";

export default function WeatherBanner() {
  const { weather, loading, error } = useWeather();

  if (loading) {
    return (
      <div className="weather-banner weather-banner--loading">
        <span className="skeleton skeleton--text" style={{ width: 200 }} />
      </div>
    );
  }

  if (error) return null;

  return (
    <div className={`weather-banner ${weather?.playable ? "weather-banner--ok" : "weather-banner--bad"}`}>
      <span className="weather-icon">{weather?.icon}</span>
      <span className="weather-info">
        <strong>Zaragoza ahora:</strong> {weather?.label} · {weather?.temp}°C · Viento {weather?.windspeed} km/h · Humedad {weather?.humidity}%
      </span>
      <span className={`weather-tag ${weather?.playable ? "tag--green" : "tag--red"}`}>
        {weather?.playable ? "✓ Buenas condiciones" : "⚠ Valorar pistas cubiertas"}
      </span>
    </div>
  );
}
