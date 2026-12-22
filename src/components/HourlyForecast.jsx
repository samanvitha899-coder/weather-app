
import {
  WiDaySunny,
  WiCloud,
  WiRain,
  WiSnow,
  WiThunderstorm
} from "react-icons/wi";

function HourlyForecast({ forecast }) {
  if (!forecast || !forecast.list) return null;

  const hourlyData = forecast.list.slice(0, 8);

  const getIcon = (condition) => {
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
      default:
        return <WiCloud />;
    }
  };

  return (
    <section className="hourly-section">
      <h2>Hourly Forecast</h2>

      <div className="hourly-container">
        {hourlyData.map((item, index) => (
          <div className="hourly-card" key={item.dt}>
            <p>
              {new Date(item.dt_txt).toLocaleTimeString("en-IN", {
                hour: "numeric",
                minute: "2-digit"
              })}
            </p>

            <div className="hourly-icon">
              {getIcon(item.weather[0].main)}
            </div>

            <h3>{Math.round(item.main.temp)}°C</h3>

            <span>
              {item.weather[0].description}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HourlyForecast;
