import { useMemo, useState } from "react";

import { useCompanies } from "./hooks/useCompanies";
import { useFavorites } from "./hooks/useFavorites";
import { SkeletonCard } from "./components/Skeleton";
import { useManagedCompanies } from "./hooks/useManagedCompanies";
import { exportCompaniesToCSV } from "./utils/companyExport";
import { importCompaniesFromCSV } from "./utils/companyImport";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import StatsCard from "./components/StatsCard";
import CompanyCard from "./components/CompanyCard";
import Analytics from "./components/Analytics";
import CompanyForm from "./components/CompanyForm";

function App() {
  const { companies, loading, error, reloadCompanies } = useCompanies();

  const {
  companies: displayedCompanies,
  setManagedCompanies,
  } = useManagedCompanies (companies);
  

  const {
    favorites,
    favoriteCount,
    toggleFavorite,
    isFavorite,
    removeFavorite,
  } = useFavorites();

  const [activeView, setActiveView] = useState("overview");
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [industryFilter, setIndustryFilter] = useState("");
  const [sortBy, setSortBy] = useState("name-asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [showCompanyForm, setShowCompanyForm] = useState(false);
  const [editingCompany, setEditingCompany] = useState(null);
  

  

  const [itemsPerPage, setItemsPerPage] = useState(4);

  const locationOptions = useMemo(
    () => [...new Set(displayedCompanies.map((c) => c.location))].sort(),
    [displayedCompanies]
  );

  const industryOptions = useMemo(
    () => [...new Set(displayedCompanies.map((c) => c.industry))].sort(),
    [displayedCompanies]
  );

  const filteredCompanies = useMemo(() => {
    let result = [...displayedCompanies];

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

    if (sortBy === "newest") {
      return b.id - a.id;
    } 

    return 0;
    });

    return result;
  }, [
    displayedCompanies,
    favorites,
    activeView,
    searchTerm,
    locationFilter,
    industryFilter,
    sortBy,
  ]);

  const totalPages = Math.ceil(
    filteredCompanies.length / itemsPerPage
  );
  const startItem = filteredCompanies.length === 0
   ? 0
   : (currentPage - 1) * itemsPerPage + 1;
   
  const endItem = Math.min(
    currentPage * itemsPerPage,
    filteredCompanies.length
  );

  const paginatedCompanies = filteredCompanies.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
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

  const handleSaveCompany = (formData) => {
  if (editingCompany) {
    setManagedCompanies((prev) =>
      (prev ?? displayedCompanies).map((company) =>
        company.id === editingCompany.id
          ? { ...company, ...formData }
          : company
      )
    );
  } else {
    const nextId = Math.max(
      0,
      ...displayedCompanies.map((company) => Number(company.id) || 0)
    ) + 1;

    setManagedCompanies((prev) => [
      ...(prev ?? displayedCompanies),
      { ...formData, id: nextId },
    ]);
  }

  setShowCompanyForm(false);
  setEditingCompany(null);
  setCurrentPage(1);
};

const handleEditCompany = (company) => {
  setEditingCompany(company);
  setShowCompanyForm(true);
};

const handleDeleteCompany = (company) => {
  const confirmDelete = window.confirm(
    `Are you sure you want to delete ${company.name}?`
  );

  if (!confirmDelete) return;

  setManagedCompanies((prev) =>
    (prev ?? displayedCompanies).filter(
      (item) => item.id !== company.id
    )
  );

  removeFavorite(company.id);

  if (selectedCompany?.id === company.id) {
    setSelectedCompany(null);
  }
};

const handleImportCompanies = async (event) => {
  const file = event.target.files?.[0];

  if (!file) return;

  try {
    const importedCompanies = await importCompaniesFromCSV(file);

    const existingNames = new Set(
      displayedCompanies.map((company) =>
        company.name.trim().toLowerCase()
      )
    );

    const newCompanies = importedCompanies.filter((company) => {
      const name = company.name.trim().toLowerCase();

      if (existingNames.has(name)) return false;

      existingNames.add(name);
      return true;
    });

    const nextId =
      Math.max(
        0,
        ...displayedCompanies.map(
          (company) => Number(company.id) || 0
        )
      ) + 1;

    const companiesToAdd = newCompanies.map((company, index) => ({
      ...company,
      id: nextId + index,
    }));

    setManagedCompanies([
      ...displayedCompanies,
      ...companiesToAdd,
    ]);

    setCurrentPage(1);

    alert(
      `Import complete! ${companiesToAdd.length} companies added. ${
        importedCompanies.length - companiesToAdd.length
      } duplicates skipped.`
    );
  } catch (error) {
    alert(`Import failed: ${error.message}`);
  }

  event.target.value = "";
};

const handleAddCompany = () => {
  setEditingCompany(null);
  setShowCompanyForm(true);
};

  const totalIndustries = industryOptions.length;
  const totalLocations = locationOptions.length;

  return (
    <div className="app-shell">
      <Sidebar
        activeView={activeView}
        onViewChange={changeView}
        companyCount={displayedCompanies.length}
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
              value={displayedCompanies.length}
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

          <Analytics companies={displayedCompanies} />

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

              <div className="section-actions">
  <span className="results-count">
    {filteredCompanies.length} results
  </span>

  <button
    className="add-company-button"
    onClick={handleAddCompany}
  >
    + Add Company
  </button>

  <button
  className="export-button"
  onClick={() => exportCompaniesToCSV(displayedCompanies)}
>
  ↓ Export CSV
</button>

<label className="import-button">
  ↑ Import CSV
  <input
    type="file"
    accept=".csv,text/csv"
    onChange={handleImportCompanies}
    hidden
  />
</label>

</div>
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

              <div className="filter-control">
  <label htmlFor="page-size">Results per page</label>

  <select
    id="page-size"
    value={itemsPerPage}
    onChange={(e) => {
      setItemsPerPage(Number(e.target.value));
      setCurrentPage(1);
    }}
  >
    <option value={4}>4 companies</option>
    <option value={6}>6 companies</option>
    <option value={9}>9 companies</option>
    <option value={12}>12 companies</option>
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
  <div className="company-grid">
    {Array.from({ length: 4 }).map((_, index) => (
      <SkeletonCard key={index} />
    ))}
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
    <div className="empty-state-icon">
      ⌕
    </div>

    <h3>
      {activeView === "favorites"
        ? "No saved companies yet"
        : searchTerm
        ? "No matching companies"
        : "No companies found"}
    </h3>

    <p>
      {activeView === "favorites"
        ? "Save your favourite companies to find them here."
        : searchTerm
        ? `We couldn't find any companies matching "${searchTerm}". Try another search.`
        : "Try adjusting your filters to discover more companies."}
    </p>

    <button
      onClick={() => {
        resetFilters();
        if (activeView === "favorites") {
          setActiveView("overview");
        }
      }}
    >
      {activeView === "favorites"
        ? "Explore companies"
        : "Clear search and filters"}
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
                      searchTerm={searchTerm}
                    />
                  ))}
                </div>

                <div className="pagination-section">
  <p className="pagination-info">
    Showing {startItem}–{endItem} of {filteredCompanies.length} companies
  </p>

  {totalPages > 1 && (
    <div className="pagination">
      <button
        disabled={currentPage === 1}
        onClick={() => setCurrentPage((page) => page - 1)}
      >
        Previous
      </button>

      {Array.from({ length: totalPages }, (_, index) => (
        <button
          key={index + 1}
          className={currentPage === index + 1 ? "active" : ""}
          onClick={() => setCurrentPage(index + 1)}
        >
          {index + 1}
        </button>
      ))}

      <button
        disabled={currentPage === totalPages}
        onClick={() => setCurrentPage((page) => page + 1)}
      >
        Next
      </button>
    </div>
  )}
</div>
              </>
            )}

          </section>
        </section>
      </main>

    
{/* Add / Edit Company Modal */}
{showCompanyForm && (
  <div
    className="modal-overlay"
    onClick={() => {
      setShowCompanyForm(false);
      setEditingCompany(null);
    }}
  >
    <section
      className="company-modal"
      role="dialog"
      aria-modal="true"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        className="modal-close"
        onClick={() => {
          setShowCompanyForm(false);
          setEditingCompany(null);
        }}
        aria-label="Close form"
      >
        ×
      </button>

      <h2>{editingCompany ? "Edit Company" : "Add New Company"}</h2>

      <CompanyForm
        initialData={editingCompany}
        onSave={handleSaveCompany}
        onCancel={() => {
          setShowCompanyForm(false);
          setEditingCompany(null);
        }}
      />
    </section>
  </div>
)}

{selectedCompany && (
  <div
    className="modal-overlay"
    onClick={() => setSelectedCompany(null)}
  >
    <section
      className="company-modal"
      role="dialog"
      aria-modal="true"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        className="modal-close"
        onClick={() => setSelectedCompany(null)}
        aria-label="Close details"
      >
        ×
      </button>

      <h2>{selectedCompany.name}</h2>
      <p><strong>Industry:</strong> {selectedCompany.industry}</p>
      <p><strong>Location:</strong> {selectedCompany.location}</p>
      <p>{selectedCompany.description}</p>

      <div className="modal-actions">
        <button
          onClick={() => {
            handleEditCompany(selectedCompany);
            setSelectedCompany(null);
          }}
        >
          Edit Company
        </button>

        <button
          onClick={() => toggleFavorite(selectedCompany.id)}
        >
          {isFavorite(selectedCompany.id)
            ? "Remove Favourite"
            : "Add to Favourites"}
        </button>

        <button
  className="delete-company-button"
  onClick={() => handleDeleteCompany(selectedCompany)}
>
  Delete Company
</button>
      </div>
    </section>
  </div>
)}

    </div>
  );
}

export default App;
