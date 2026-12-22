
import { MdWbSunny, MdNightsStay } from "react-icons/md";

function SunriseSunset({ weather }) {
  if (!weather || !weather.sys) return null;

  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    });
  };

  return (
    <section className="sun-card">
      <h2>Sunrise & Sunset</h2>

      <div className="sun-container">

        <div className="sun-item">
          <MdWbSunny className="sunrise-icon" />
          <div>
            <p>Sunrise</p>
            <h3>{formatTime(weather.sys.sunrise)}</h3>
          </div>
        </div>

        <div className="sun-item">
          <MdNightsStay className="sunset-icon" />
          <div>
            <p>Sunset</p>
            <h3>{formatTime(weather.sys.sunset)}</h3>
          </div>
        </div>

      </div>
    </section>
  );
}

export default SunriseSunset;
