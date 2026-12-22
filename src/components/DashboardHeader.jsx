
import { useEffect, useState } from "react";
import { MdSearch, MdNotifications, MdCalendarToday } from "react-icons/md";

function DashboardHeader({ onSearch }) {
  const [city, setCity] = useState("");
  const [dateTime, setDateTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setDateTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (city.trim()) {
      onSearch(city.trim());
      setCity("");
    }
  };

  return (
    <header className="dashboard-header">

      <div className="header-title">
        <h1>Weather Dashboard</h1>
        <p>Welcome back! Here's your weather overview.</p>
      </div>

      <div className="header-actions">

        <form className="header-search" onSubmit={handleSubmit}>
          <MdSearch />
          <input
            type="text"
            placeholder="Search city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>

        <div className="header-date">
          <MdCalendarToday />
          <span>
            {dateTime.toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric"
            })}
          </span>
          <span>
            {dateTime.toLocaleTimeString("en-IN")}
          </span>
        </div>

        <button className="notification-button" aria-label="Notifications">
          <MdNotifications />
        </button>

      </div>
    </header>
  );
}

export default DashboardHeader;
