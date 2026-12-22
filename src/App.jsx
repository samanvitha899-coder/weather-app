
import { useState } from "react";

import Sidebar from "./components/Sidebar";
import DashboardHeader from "./components/DashboardHeader";
import WeatherCard from "./components/WeatherCard";
import WeatherDetails from "./components/WeatherDetails";
import Forecast from "./components/Forecast";
import RecentSearches from "./components/RecentSearches";
import HourlyForecast from "./components/HourlyForecast";
import WeatherChart from "./components/WeatherChart";
import SunriseSunset from "./components/SunriseSunset";
import Loading from "./components/Loading";

import {
  getCurrentWeather,
  getForecast
} from "./services/weatherService";

import "./App.css";

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);

  const [recentCities, setRecentCities] = useState([]);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [activeMenu, setActiveMenu] = useState("Dashboard");

  const handleSearch = async (city) => {
    setLoading(true);
    setError("");

    try {
      const weatherData = await getCurrentWeather(city);
      const forecastData = await getForecast(city);

      setWeather(weatherData);
      setForecast(forecastData);

      setRecentCities((prev) => [
        weatherData.name,
        ...prev.filter(
          (item) =>
            item.toLowerCase() !== weatherData.name.toLowerCase()
        )
      ].slice(0, 5));

      setActiveMenu("Dashboard");

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard">

      <Sidebar
        activeMenu={activeMenu}
        onMenuChange={setActiveMenu}
      />

      <main className="dashboard-main">

        <DashboardHeader onSearch={handleSearch} />

        {activeMenu === "Recent Searches" ? (

          <section className="recent-searches-page">
            <h2>Recent Searches</h2>
            <p>Your recently searched cities</p>

            {recentCities.length === 0 ? (
              <div className="welcome-message">
                <h3>No recent searches yet</h3>
                <p>Search for a city to see it here.</p>
              </div>
            ) : (
              <div className="recent-list">
                {recentCities.map((city, index) => (
                  <button
                    key={index}
                    onClick={() => handleSearch(city)}
                  >
                    {city}
                  </button>
                ))}
              </div>
            )}
          </section>

        ) : (

          <>

            {loading && <Loading />}

            {error && <p className="error">{error}</p>}

            {weather && (
              <>

                <div className="dashboard-grid">

                  <div className="main-weather">
                    <WeatherCard weather={weather} />
                  </div>

                  <div className="sunrise-area">
                    <SunriseSunset weather={weather} />
                  </div>

                </div>

                <WeatherDetails weather={weather} />

                <HourlyForecast forecast={forecast} />

                <WeatherChart forecast={forecast} />

                <Forecast forecast={forecast} />

              </>
            )}

            {!weather && !loading && !error && (
              <div className="welcome-message">
                <h2>Welcome to SkyCast 🌤️</h2>
                <p>
                  Search for a city to explore its weather dashboard.
                </p>
              </div>
            )}

          </>

        )}

      </main>

    </div>
  );
}

export default App;
