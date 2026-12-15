
function WeatherDetails({ weather }) {

  if (!weather) {
    return null;
  }

  return (
    <div className="weather-details">

      <div className="detail">
        <h3>Humidity</h3>
        <p>{weather.main.humidity}%</p>
      </div>

      <div className="detail">
        <h3>Wind Speed</h3>
        <p>{weather.wind.speed.toFixed(1)} m/s</p>
      </div>

      <div className="detail">
        <h3>Feels Like</h3>
        <p>{Math.round(weather.main.feels_like)}°C</p>
      </div>

      <div className="detail">
        <h3>Pressure</h3>
        <p>{weather.main.pressure} hPa</p>
      </div>

    </div>
  );
}

export default WeatherDetails;
