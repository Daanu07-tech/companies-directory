function CompanyCard({
  company,
  onViewDetails,
  isFavorite,
  onToggleFavorite,
  searchTerm = "",
}) {
  const highlightName = (name) => {
    const query = searchTerm.trim();

    if (!query) return name;

    const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const parts = name.split(new RegExp(`(${escapedQuery})`, "gi"));

    return parts.map((part, index) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <mark key={index} className="search-highlight">
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  return (
    <article className="company-card">
      <div className="company-card-header">
        <div className="company-avatar">
          {company.name.charAt(0).toUpperCase()}
        </div>

        <button
          className={`favorite-button ${isFavorite ? "active" : ""}`}
          onClick={() => onToggleFavorite(company.id)}
          aria-label={
            isFavorite ? "Remove from favourites" : "Add to favourites"
          }
        >
          {isFavorite ? "♥" : "♡"}
        </button>
      </div>

      <div className="company-card-content">
        <span className="company-industry">{company.industry}</span>

        <h3>{highlightName(company.name)}</h3>

        <p className="company-location">
          📍 {company.location}
        </p>

        <p className="company-description">
          {company.description}
        </p>
      </div>

      <div className="company-card-footer">
        <button
          className="details-button"
          onClick={() => onViewDetails(company)}
        >
          View details →
        </button>
      </div>
    </article>
  );
}

export default CompanyCard;
