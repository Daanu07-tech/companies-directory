
function StatsCard({ title, value, description, icon }) {
  return (
    <article className="stats-card">
      <div className="stats-card-top">
        <span className="stats-card-icon">{icon}</span>
        <span className="stats-card-label">{title}</span>
      </div>

      <h2 className="stats-card-value">{value}</h2>

      <p className="stats-card-description">{description}</p>
    </article>
  );
}

export default StatsCard;
