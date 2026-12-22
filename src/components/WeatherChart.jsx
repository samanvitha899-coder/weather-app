
function WeatherChart({ forecast }) {
  if (!forecast || !forecast.list) return null;

  const data = forecast.list.slice(0, 8);

  const temperatures = data.map(item => item.main.temp);
  const minTemp = Math.min(...temperatures) - 2;
  const maxTemp = Math.max(...temperatures) + 2;

  const points = temperatures.map((temp, index) => {
    const x = 35 + index * 75;
    const y =
      165 -
      ((temp - minTemp) / (maxTemp - minTemp)) * 120;

    return `${x},${y}`;
  }).join(" ");

  return (
    <section className="weather-chart">
      <div className="chart-heading">
        <div>
          <h2>Temperature Trend</h2>
          <p>Upcoming weather conditions</p>
        </div>
        <span>Next 24 Hours</span>
      </div>

      <div className="chart-wrapper">
        <svg
          viewBox="0 0 600 210"
          className="temperature-svg"
          role="img"
          aria-label="Temperature trend for the next 24 hours"
        >
          <defs>
            <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
            </linearGradient>
          </defs>

          {[40, 80, 120, 160].map(y => (
            <line
              key={y}
              x1="25"
              y1={y}
              x2="575"
              y2={y}
              stroke="#ffffff20"
              strokeDasharray="5 5"
            />
          ))}

          <polygon
            points={`35,180 ${points} 560,180`}
            fill="url(#tempGradient)"
          />

          <polyline
            points={points}
            fill="none"
            stroke="#a78bfa"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {temperatures.map((temp, index) => {
            const x = 35 + index * 75;
            const y =
              165 -
              ((temp - minTemp) / (maxTemp - minTemp)) * 120;

            return (
              <g key={index}>
                <circle
                  cx={x}
                  cy={y}
                  r="5"
                  fill="#c4b5fd"
                  stroke="#fff"
                  strokeWidth="2"
                />
                <text
                  x={x}
                  y={y - 14}
                  fill="white"
                  fontSize="12"
                  textAnchor="middle"
                >
                  {Math.round(temp)}°
                </text>
                <text
                  x={x}
                  y="200"
                  fill="#cbd5e1"
                  fontSize="11"
                  textAnchor="middle"
                >
                  {new Date(data[index].dt_txt).toLocaleTimeString(
                    "en-IN",
                    { hour: "numeric" }
                  )}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </section>
  );
}

export default WeatherChart;
