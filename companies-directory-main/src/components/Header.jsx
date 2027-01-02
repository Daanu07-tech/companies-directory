
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Header({ searchTerm, onSearchChange, favoriteCount }) {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    const { error } = await signOut();

    if (error) {
      alert(error.message);
      return;
    }

    navigate("/login");
  };

  const userEmail = user?.email || "User";
  const avatarLetter = userEmail.charAt(0).toUpperCase();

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

          <div className="profile-avatar">
            {avatarLetter}
          </div>

          <div className="profile-account">
            <span className="profile-email">{userEmail}</span>

            <button
              type="button"
              className="logout-button"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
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
