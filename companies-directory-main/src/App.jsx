import { useMemo, useState } from "react";

import { useCompanies } from "./hooks/useCompanies";
import { useFavorites } from "./hooks/useFavorites";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import StatsCard from "./components/StatsCard";
import CompanyCard from "./components/CompanyCard";

function App() {
  const { companies, loading, error, reloadCompanies } = useCompanies();

  const {
    favorites,
    favoriteCount,
    toggleFavorite,
    isFavorite,
  } = useFavorites();

  const [activeView, setActiveView] = useState("overview");
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [industryFilter, setIndustryFilter] = useState("");
  const [sortBy, setSortBy] = useState("name-asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCompany, setSelectedCompany] = useState(null);

  const ITEMS_PER_PAGE = 4;

  const locationOptions = useMemo(
    () => [...new Set(companies.map((c) => c.location))].sort(),
    [companies]
  );

  const industryOptions = useMemo(
    () => [...new Set(companies.map((c) => c.industry))].sort(),
    [companies]
  );

  const filteredCompanies = useMemo(() => {
    let result = [...companies];

    if (activeView === "favorites") {
      result = result.filter((company) =>
        favorites.includes(company.id)
      );
    }

    if (searchTerm.trim()) {
      const query = searchTerm.toLowerCase().trim();

      result = result.filter((company) =>
        [
          company.name,
          company.location,
          company.industry,
          company.description,
        ]
          .join(" ")
          .toLowerCase()
          .includes(query)
      );
    }

    if (locationFilter) {
      result = result.filter(
        (company) => company.location === locationFilter
      );
    }

    if (industryFilter) {
      result = result.filter(
        (company) => company.industry === industryFilter
      );
    }

    result.sort((a, b) => {
      if (sortBy === "name-asc") {
        return a.name.localeCompare(b.name);
      }

      if (sortBy === "name-desc") {
        return b.name.localeCompare(a.name);
      }

      return a.id - b.id;
    });

    return result;
  }, [
    companies,
    favorites,
    activeView,
    searchTerm,
    locationFilter,
    industryFilter,
    sortBy,
  ]);

  const totalPages = Math.ceil(
    filteredCompanies.length / ITEMS_PER_PAGE
  );

  const paginatedCompanies = filteredCompanies.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const resetFilters = () => {
    setSearchTerm("");
    setLocationFilter("");
    setIndustryFilter("");
    setSortBy("name-asc");
    setCurrentPage(1);
  };

  const changeView = (view) => {
    setActiveView(view);
    setCurrentPage(1);
    resetFilters();
  };

  const handleSearch = (value) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  const handleFilterChange = (setter, value) => {
    setter(value);
    setCurrentPage(1);
  };

  const totalIndustries = industryOptions.length;
  const totalLocations = locationOptions.length;

  return (
    <div className="app-shell">
      <Sidebar
        activeView={activeView}
        onViewChange={changeView}
        companyCount={companies.length}
        favoriteCount={favoriteCount}
      />

      <main className="main-content">
        <Header
          searchTerm={searchTerm}
          onSearchChange={handleSearch}
          favoriteCount={favoriteCount}
        />

        <section className="dashboard-content">

          <div className="stats-grid">
            <StatsCard
              title="Total Companies"
              value={companies.length}
              description="Companies in directory"
              icon="🏢"
            />

            <StatsCard
              title="Industries"
              value={totalIndustries}
              description="Different business sectors"
              icon="◈"
            />

            <StatsCard
              title="Locations"
              value={totalLocations}
              description="Cities represented"
              icon="📍"
            />

            <StatsCard
              title="Favourites"
              value={favoriteCount}
              description="Your saved companies"
              icon="♥"
            />
          </div>

          <section className="directory-section">

            <div className="section-heading">
              <div>
                <p className="section-eyebrow">YOUR DIRECTORY</p>

                <h2>
                  {activeView === "favorites"
                    ? "Saved Companies"
                    : activeView === "companies"
                    ? "All Companies"
                    : "Company Overview"}
                </h2>

                <p>
                  Explore and discover businesses across different industries.
                </p>
              </div>

              <span className="results-count">
                {filteredCompanies.length} results
              </span>
            </div>

            <div className="filter-toolbar">

              <div className="filter-control">
                <label htmlFor="location-filter">Location</label>

                <select
                  id="location-filter"
                  value={locationFilter}
                  onChange={(e) =>
                    handleFilterChange(
                      setLocationFilter,
                      e.target.value
                    )
                  }
                >
                  <option value="">All locations</option>

                  {locationOptions.map((location) => (
                    <option key={location} value={location}>
                      {location}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-control">
                <label htmlFor="industry-filter">Industry</label>

                <select
                  id="industry-filter"
                  value={industryFilter}
                  onChange={(e) =>
                    handleFilterChange(
                      setIndustryFilter,
                      e.target.value
                    )
                  }
                >
                  <option value="">All industries</option>

                  {industryOptions.map((industry) => (
                    <option key={industry} value={industry}>
                      {industry}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-control">
                <label htmlFor="sort-filter">Sort by</label>

                <select
                  id="sort-filter"
                  value={sortBy}
                  onChange={(e) =>
                    handleFilterChange(setSortBy, e.target.value)
                  }
                >
                  <option value="name-asc">Name: A to Z</option>
                  <option value="name-desc">Name: Z to A</option>
                  <option value="newest">Recently added</option>
                </select>
              </div>

              <button
                className="reset-button"
                onClick={resetFilters}
              >
                Reset filters
              </button>

            </div>

            {loading && (
              <div className="status-message">
                Loading companies...
              </div>
            )}

            {error && !loading && (
              <div className="error-message">
                <p>Unable to load companies: {error}</p>

                <button onClick={reloadCompanies}>
                  Try again
                </button>
              </div>
            )}

            {!loading && !error && filteredCompanies.length === 0 && (
              <div className="empty-state">
                <span>⌕</span>

                <h3>
                  {activeView === "favorites"
                    ? "No saved companies yet"
                    : "No companies found"}
                </h3>

                <p>
                  Try changing your search or filters.
                </p>

                <button onClick={resetFilters}>
                  Clear filters
                </button>
              </div>
            )}

            {!loading && !error && filteredCompanies.length > 0 && (
              <>
                <div className="company-grid">
                  {paginatedCompanies.map((company) => (
                    <CompanyCard
                      key={company.id}
                      company={company}
                      isFavorite={isFavorite(company.id)}
                      onToggleFavorite={toggleFavorite}
                      onViewDetails={setSelectedCompany}
                    />
                  ))}
                </div>

                {totalPages > 1 && (
                  <div className="pagination">
                    <button
                      disabled={currentPage === 1}
                      onClick={() =>
                        setCurrentPage((page) => page - 1)
                      }
                    >
                      Previous
                    </button>

                    <span>
                      Page {currentPage} of {totalPages}
                    </span>

                    <button
                      disabled={currentPage === totalPages}
                      onClick={() =>
                        setCurrentPage((page) => page + 1)
                      }
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )}

          </section>
        </section>
      </main>

      {selectedCompany && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedCompany(null)}
        >
          <section
            className="company-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="company-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedCompany(null)}
              aria-label="Close company details"
            >
              ×
            </button>

            <div className="company-avatar modal-avatar">
              {selectedCompany.name.charAt(0).toUpperCase()}
            </div>

            <span className="company-industry">
              {selectedCompany.industry}
            </span>

            <h2 id="company-modal-title">
              {selectedCompany.name}
            </h2>

            <p className="company-location">
              📍 {selectedCompany.location}
            </p>

            <p>{selectedCompany.description}</p>

            <button
              className="details-button"
              onClick={() => toggleFavorite(selectedCompany.id)}
            >
              {isFavorite(selectedCompany.id)
                ? "♥ Remove from favourites"
                : "♡ Add to favourites"}
            </button>
          </section>
        </div>
      )}

    </div>
  );
}

export default App;
