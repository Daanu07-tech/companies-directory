function CompanyCard({ company, onViewDetails, isFavorite, onToggleFavorite }) {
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

        <h3>{company.name}</h3>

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
