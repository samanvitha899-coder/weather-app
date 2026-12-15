
function Forecast({ forecast }) {

  if (!forecast || !forecast.list) {
    return null;
  }

  // Get one forecast for each day
  const dailyForecast = forecast.list.filter((item) =>
    item.dt_txt.includes("12:00:00")
  );

  return (
    <div className="forecast">

      <h2>5-Day Forecast</h2>

      <div className="forecast-container">

        {dailyForecast.map((item, index) => (
          <div className="forecast-card" key={index}>

            <p>
              {new Date(item.dt_txt).toLocaleDateString(
                "en-US",
                { weekday: "short" }
              )}
            </p>

            <img
              src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
              alt={item.weather[0].description}
            />

            <h3>{Math.round(item.main.temp)}°C</h3>

            <p>{item.weather[0].description}</p>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Forecast;
