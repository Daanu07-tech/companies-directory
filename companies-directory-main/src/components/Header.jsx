function Header({ searchTerm, onSearchChange, favoriteCount }) {
  return (
    <header className="dashboard-header">
      <div className="header-heading">
        <div>
          <p className="header-eyebrow">WORKSPACE / DIRECTORY</p>
          <h1>Discover Companies</h1>
          <p className="header-subtitle">
            Explore businesses, industries and opportunities.
          </p>
        </div>

        <div className="header-profile">
          <span className="header-favorite-count">
            ♥ {favoriteCount} Saved
          </span>
          <div className="profile-avatar">D</div>
        </div>
      </div>

      <div className="header-search">
        <span className="search-icon">⌕</span>

        <input
          type="search"
          placeholder="Search companies, industries or locations..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search companies"
        />

        {searchTerm && (
          <button
            type="button"
            className="clear-search-button"
            onClick={() => onSearchChange("")}
            aria-label="Clear search"
            title="Clear search"
          >
            ×
          </button>
        )}

        <span className="search-shortcut">SEARCH</span>
      </div>
    </header>
  );
}

export default Header;
