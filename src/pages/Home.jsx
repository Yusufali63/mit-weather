import { useEffect, useState } from "react";
import { cities, getWeather } from "../Api";

function Home({ city, setCity, unit, setUnit }) {

  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch weather whenever city or temperature unit changes
  useEffect(() => {

    let active = true;

    async function fetchWeather() {
      setLoading(true);
      setError("");

      try {
        const result = await getWeather(city, unit);

        if (active) {
          setWeather(result);
        }

      } catch (err) {
        if (active) {
          setError("Unable to load weather. Please try again.");
        }

      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchWeather();

    // Prevent old requests from updating the page
    return () => {
      active = false;
    };

  }, [city, unit]);

  const symbol = unit === "celsius" ? "°C" : "°F";

  // Display a suitable icon for the current weather
  function getIcon(condition) {
    const value = condition.toLowerCase();

    if (value.includes("rain") || value.includes("drizzle")) return "🌧️";
    if (value.includes("snow")) return "❄️";
    if (value.includes("thunder")) return "⛈️";
    if (value.includes("fog")) return "🌫️";
    if (value.includes("cloud") || value.includes("overcast")) return "☁️";

    return "☀️";
  }

  return (
    <div className="home-page">

      <h1>Weather Dashboard</h1>
      <p className="subtitle">
        Check the current weather in cities around the world.
      </p>

      {/* City selection and temperature unit */}
      <div className="controls">

        <div>
          <label htmlFor="city">Select City:</label>

          <select
            id="city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          >
            {cities.map((item) => (
              <option key={item.name} value={item.name}>
                {item.name}, {item.country}
              </option>
            ))}
          </select>
        </div>

        <div className="unit-buttons">
          <button
            className={unit === "celsius" ? "active" : ""}
            onClick={() => setUnit("celsius")}
          >
            °C
          </button>

          <button
            className={unit === "fahrenheit" ? "active" : ""}
            onClick={() => setUnit("fahrenheit")}
          >
            °F
          </button>
        </div>

      </div>

      {/* Loading and error messages */}
      {loading && <p className="message">Loading weather...</p>}

      {error && <p className="error">{error}</p>}

      {/* Display weather information */}
      {!loading && !error && weather && (

        <div className="weather-container">

          <div className="main-weather">

            <div>
              <h2>{weather.city}, {weather.country}</h2>
              <p>{weather.condition}</p>
              <small>Last updated: {weather.observedAt.replace("T", " ")}</small>
            </div>

            <div className="temperature">
              <span>{getIcon(weather.condition)}</span>
              <h1>{Math.round(weather.temperature)}{symbol}</h1>
            </div>

          </div>

          <div className="weather-details">

            <div className="weather-card">
              <span>💧</span>
              <p>Humidity</p>
              <h3>{weather.humidity}%</h3>
            </div>

            <div className="weather-card">
              <span>🌡️</span>
              <p>Feels Like</p>
              <h3>{Math.round(weather.feelsLike)}{symbol}</h3>
            </div>

            <div className="weather-card">
              <span>💨</span>
              <p>Wind Speed</p>
              <h3>{Math.round(weather.windSpeed)} km/h</h3>
            </div>

            <div className="weather-card">
              <span>☔</span>
              <p>Precipitation</p>
              <h3>{weather.precipitation} mm</h3>
            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default Home;
