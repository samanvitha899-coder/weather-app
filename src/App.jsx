
import { useState } from "react";
import Loading from "./components/Loading";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import WeatherDetails from "./components/WeatherDetails";
import Forecast from "./components/Forecast";

import {
  getCurrentWeather,
  getForecast
} from "./services/weatherService";

import "./App.css";

function App() {
  const [recentCities, setRecentCities] = useState([]);
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async (city) => {
    setLoading(true);
    setError("");

    try {

      const weatherData = await getCurrentWeather(city);
      const forecastData = await getForecast(city);

      setWeather(weatherData);
      setForecast(forecastData);

    } catch (err) {

      setWeather(null);
      setForecast(null);
      setError(err.message);

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="app">

      <h1>Weather App</h1>

      <SearchBar onSearch={handleSearch} />

      {loading && <Loading />}

      {error && <p className="error">{error}</p>}

      <WeatherCard weather={weather} />

      <WeatherDetails weather={weather} />

      <Forecast forecast={forecast} />

    </div>
  );
}

export default App;
