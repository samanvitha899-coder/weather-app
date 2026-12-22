
import {
  MdDashboard,
  MdHistory,
  MdWbSunny
} from "react-icons/md";

function Sidebar({ activeMenu, onMenuChange }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <MdWbSunny />
        <h2>SkyCast</h2>
      </div>

      <p className="sidebar-heading">MENU</p>

      <nav>
        <a
          href="#"
          className={activeMenu === "Dashboard" ? "active" : ""}
          onClick={(e) => {
            e.preventDefault();
            onMenuChange("Dashboard");
          }}
        >
          <MdDashboard /> Dashboard
        </a>

        <a
          href="#"
          className={activeMenu === "Recent Searches" ? "active" : ""}
          onClick={(e) => {
            e.preventDefault();
            onMenuChange("Recent Searches");
          }}
        >
          <MdHistory /> Recent Searches
        </a>
      </nav>

      <div className="sidebar-footer">
        <p>Weather made simple.</p>
        <span>Stay ahead of the weather 🌤️</span>
      </div>
    </aside>
  );
}

export default Sidebar;
