
import {
  WiDaySunny,
  WiCloud,
  WiRain,
  WiSnow,
  WiThunderstorm,
  WiFog
} from "react-icons/wi";

function WeatherCard({ weather }) {
  if (!weather) return null;

  const condition = weather.weather[0].main;

  const getWeatherIcon = () => {
    switch (condition) {
      case "Clear":
        return <WiDaySunny />;
      case "Clouds":
        return <WiCloud />;
      case "Rain":
      case "Drizzle":
        return <WiRain />;
      case "Snow":
        return <WiSnow />;
      case "Thunderstorm":
        return <WiThunderstorm />;
      case "Mist":
      case "Fog":
      case "Haze":
        return <WiFog />;
      default:
        return <WiDaySunny />;
    }
  };

  return (
    <div className="weather-card">
      <h2>{weather.name}</h2>
      <div className="weather-icon">
        {getWeatherIcon()}
      </div>
      <h1>{Math.round(weather.main.temp)}°C</h1>
      <h3>{weather.weather[0].description}</h3>
      <p>
        Feels Like: {Math.round(weather.main.feels_like)}°C
      </p>
    </div>
  );
}

export default WeatherCard;
