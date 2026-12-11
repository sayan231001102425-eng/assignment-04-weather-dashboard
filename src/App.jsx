
import { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

  const getWeather = async (e) => {
    e.preventDefault();

    if (!city.trim()) {
      setError("Please enter a city name.");
      return;
    }

    if (!API_KEY) {
      setError("API Key is missing. Check your .env file.");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          city.trim()
        )}&appid=${API_KEY}&units=metric`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message === "city not found"
            ? "City not found. Please enter a valid city."
            : data.message || "Unable to fetch weather data."
        );
      }

      setWeather(data);
      setCity("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Convert sunrise and sunset into the city's local time
  const formatTime = (timestamp) => {
    if (!weather) return "--:--";

    return new Date(
      (timestamp + weather.timezone) * 1000
    )
      .toISOString()
      .slice(11, 16);
  };

  const weatherIcon = weather
    ? `https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`
    : "";

  return (
    <div className="app">
      <div className="background-glow glow-one"></div>
      <div className="background-glow glow-two"></div>

      <header className="header">
        <a href="#" className="logo">
          <span className="logo-icon">☀</span>
          Weather<span>Now</span>
        </a>

        <p>YOUR PERSONAL WEATHER EXPERIENCE</p>
      </header>

      <main className="container">
        <section className="intro">
          <span className="eyebrow">WEATHER DASHBOARD</span>
          <h1>Discover the weather<br />around <span>you.</span></h1>
          <p>Real-time weather updates for cities around the world.</p>
        </section>

        <form className="search-box" onSubmit={getWeather}>
          <span className="search-icon">⌕</span>

          <input
            type="text"
            placeholder="Search for a city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Searching..." : "Search"}
            <span> →</span>
          </button>
        </form>

        {loading && (
          <div className="loading glass">
            <div className="spinner"></div>
            <p>Getting the latest weather...</p>
          </div>
        )}

        {error && <div className="error">{error}</div>}

        {weather && (
          <section className="dashboard">
            <div className="main-weather glass">
              <div className="weather-top">
                <div>
                  <span className="small-label">CURRENT WEATHER</span>
                  <h2>{weather.name}, {weather.sys.country}</h2>
                  <p className="date-label">
                    Live weather conditions
                  </p>
                </div>

                <span className="live-badge">
                  <span></span> LIVE
                </span>
              </div>

              <div className="weather-main">
                <div className="temperature">
                  <h1>{Math.round(weather.main.temp)}<sup>°C</sup></h1>
                  <p>{weather.weather[0].description}</p>
                  <span>
                    Feels like {Math.round(weather.main.feels_like)}°C
                  </span>
                </div>

                <div className="weather-art">
                  <img src={weatherIcon} alt={weather.weather[0].description} />
                </div>
              </div>

              <div className="temperature-range">
                <span>↑ {Math.round(weather.main.temp_max)}° High</span>
                <span>↓ {Math.round(weather.main.temp_min)}° Low</span>
              </div>
            </div>

            <div className="details-heading">
              <div>
                <span className="small-label">WEATHER DETAILS</span>
                <h2>Today's Highlights</h2>
              </div>
            </div>

            <div className="weather-grid">
              <div className="info glass">
                <div className="info-top">
                  <span className="info-icon">💧</span>
                  <span>HUMIDITY</span>
                </div>
                <h3>{weather.main.humidity}<small>%</small></h3>
                <p>Relative humidity</p>
              </div>

              <div className="info glass">
                <div className="info-top">
                  <span className="info-icon">🌬️</span>
                  <span>WIND SPEED</span>
                </div>
                <h3>{weather.wind.speed}<small> m/s</small></h3>
                <p>Current wind speed</p>
              </div>

              <div className="info glass">
                <div className="info-top">
                  <span className="info-icon">🌅</span>
                  <span>SUNRISE</span>
                </div>
                <h3>{formatTime(weather.sys.sunrise)}</h3>
                <p>Local city time</p>
              </div>

              <div className="info glass">
                <div className="info-top">
                  <span className="info-icon">🌇</span>
                  <span>SUNSET</span>
                </div>
                <h3>{formatTime(weather.sys.sunset)}</h3>
                <p>Local city time</p>
              </div>

              <div className="info glass">
                <div className="info-top">
                  <span className="info-icon">🌡️</span>
                  <span>PRESSURE</span>
                </div>
                <h3>{weather.main.pressure}<small> hPa</small></h3>
                <p>Atmospheric pressure</p>
              </div>

              <div className="info glass">
                <div className="info-top">
                  <span className="info-icon">👁️</span>
                  <span>VISIBILITY</span>
                </div>
                <h3>{(weather.visibility / 1000).toFixed(1)}<small> km</small></h3>
                <p>Current visibility</p>
              </div>
            </div>
          </section>
        )}

        {!weather && !loading && !error && (
          <div className="welcome glass">
            <div className="welcome-icon">🌤️</div>
            <h2>Ready to explore?</h2>
            <p>Enter a city name above to discover its current weather.</p>
          </div>
        )}
      </main>

      <footer className="footer">
        <p>© 2026 WeatherNow</p>
        <span>Powered by OpenWeatherMap</span>
      </footer>
    </div>
  );
}

export default App;
