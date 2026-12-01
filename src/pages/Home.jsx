
import { useEffect, useState } from "react";
import { getWeather } from "../services/weatherApi";

function Home() {
  const [city, setCity] = useState("Kathmandu");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [unit, setUnit] = useState(() => {
    return localStorage.getItem("temperatureUnit") || "C";
  });

  useEffect(() => {
    async function fetchWeather() {
      try {
        setLoading(true);
        setError("");

        const data = await getWeather(city);
        setWeather(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchWeather();
  }, [city]);

  function changeUnit() {
    const newUnit = unit === "C" ? "F" : "C";

    setUnit(newUnit);
    localStorage.setItem("temperatureUnit", newUnit);
  }

  function getCondition(code) {
    if (code === 0) return "Clear Sky";
    if (code === 1) return "Mainly Clear";
    if (code === 2) return "Partly Cloudy";
    if (code === 3) return "Overcast";
    if (code === 45 || code === 48) return "Fog";

    if (code >= 51 && code <= 67) return "Drizzle or Rain";
    if (code >= 71 && code <= 77) return "Snow";
    if (code >= 80 && code <= 82) return "Rain Showers";
    if (code >= 95) return "Thunderstorm";

    return "Unknown Conditions";
  }

  function convertTemperature(temp) {
    return unit === "F"
      ? (temp * 9) / 5 + 32
      : temp;
  }

  return (
    <div className="home-page">
      <h1>Weather Dashboard</h1>

      <p>
        Check current weather conditions around the world.
      </p>

      <div className="weather-controls">
        <label htmlFor="city">Select City:</label>

        <select
          id="city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        >
          <option value="Kathmandu">Kathmandu</option>
          <option value="London">London</option>
          <option value="Tokyo">Tokyo</option>
          <option value="New York">New York</option>
          <option value="Sydney">Sydney</option>
        </select>

        <button onClick={changeUnit}>
          Switch to °{unit === "C" ? "F" : "C"}
        </button>
      </div>

      {loading && <p>Loading weather information...</p>}

      {error && <p className="error">{error}</p>}

      {weather && !loading && !error && (
        <div className="weather-card">
          <h2>{city}</h2>

          <h1>
            {convertTemperature(weather.temperature).toFixed(1)}
            °{unit}
          </h1>

          <h3>{getCondition(weather.weatherCode)}</h3>

          <div className="weather-details">
            <div>
              <h4>Humidity</h4>
              <p>{weather.humidity}%</p>
            </div>

            <div>
              <h4>Wind Speed</h4>
              <p>{weather.windSpeed} km/h</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
