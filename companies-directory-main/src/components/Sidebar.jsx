function Sidebar({
  activeView,
  onViewChange,
  companyCount,
  favoriteCount,
}) {
  const navigation = [
    { id: "overview", label: "Overview", icon: "◫" },
    { id: "companies", label: "Companies", icon: "▦" },
    { id: "favorites", label: "Favourites", icon: "♡" },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">C</div>
        <div>
          <h2>Company<span>OS</span></h2>
          <p>DISCOVERY PLATFORM</p>
        </div>
      </div>

      <div className="sidebar-section-label">WORKSPACE</div>

      <nav className="sidebar-navigation">
        {navigation.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${
              activeView === item.id ? "active" : ""
            }`}
            onClick={() => onViewChange(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.label}</span>

            {item.id === "companies" && (
              <span className="nav-count">{companyCount}</span>
            )}

            {item.id === "favorites" && (
              <span className="nav-count">{favoriteCount}</span>
            )}
          </button>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-status">
          <span className="status-dot"></span>
          All systems operational
        </div>
        <p>COMPANYOS · VERSION 2.0</p>
      </div>
    </aside>
  );
}

export default Sidebar;
