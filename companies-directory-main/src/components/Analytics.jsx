
import { useMemo } from "react";

function Analytics({ companies }) {
  const analytics = useMemo(() => {
    const industries = {};
    const locations = {};

    companies.forEach((company) => {
      industries[company.industry] =
        (industries[company.industry] || 0) + 1;

      locations[company.location] =
        (locations[company.location] || 0) + 1;
    });

    return {
      industries: Object.entries(industries).sort(
        (a, b) => b[1] - a[1]
      ),
      locations: Object.entries(locations).sort(
        (a, b) => b[1] - a[1]
      ),
    };
  }, [companies]);

  const getPercentage = (value) => {
    if (companies.length === 0) return 0;

    return Math.round((value / companies.length) * 100);
  };

  const renderBreakdown = (items) =>
    items.map(([name, count]) => (
      <div className="analytics-item" key={name}>
        <div className="analytics-item-heading">
          <span>{name}</span>
          <span>{count} ({getPercentage(count)}%)</span>
        </div>

        <div className="analytics-track">
          <div
            className="analytics-bar"
            style={{ width: `${getPercentage(count)}%` }}
          />
        </div>
      </div>
    ));

  return (
    <section className="analytics-section">
      <div className="analytics-heading">
        <div>
          <p className="section-eyebrow">BUSINESS INTELLIGENCE</p>
          <h2>Directory Analytics</h2>
          <p>Understand your companies by industry and location.</p>
        </div>

        <span className="analytics-total">
          {companies.length} Companies
        </span>
      </div>

      <div className="analytics-grid">
        <div className="analytics-card">
          <div className="analytics-card-heading">
            <h3>Industry Distribution</h3>
            <span>By sector</span>
          </div>

          {analytics.industries.length > 0
            ? renderBreakdown(analytics.industries)
            : <p>No industry data available.</p>}
        </div>

        <div className="analytics-card">
          <div className="analytics-card-heading">
            <h3>Location Distribution</h3>
            <span>By city</span>
          </div>

          {analytics.locations.length > 0
            ? renderBreakdown(analytics.locations)
            : <p>No location data available.</p>}
        </div>
      </div>
    </section>
  );
}

export default Analytics;
