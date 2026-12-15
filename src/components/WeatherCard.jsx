
function WeatherCard({ weather }) {

  if (!weather) {
    return null;
  }

  const icon = weather.weather[0].icon;
console.log("Weather icon code:", weather.weather[0].icon);
  return (
    <div className="weather-card">

      <h2>{weather.name}</h2>

      <img
  src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
  alt={weather.weather[0].description}
  width="150"
  height="150"
/>

      <h1>{Math.round(weather.main.temp)}°C</h1>

      <h3>{weather.weather[0].description}</h3>

      <p>
        Feels Like: {Math.round(weather.main.feels_like)}°C
      </p>

    </div>
  );
}

export default WeatherCard;
