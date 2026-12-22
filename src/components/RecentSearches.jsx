
function RecentSearches({ cities, onSelect }) {
  if (!cities || cities.length === 0) return null;

  return (
    <div className="recent-searches">
      <h3>Recent Searches</h3>
      <div className="recent-list">
        {cities.map((city, index) => (
          <button
            key={index}
            onClick={() => onSelect(city)}
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  );
}

export default RecentSearches;
