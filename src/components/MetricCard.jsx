import React from 'react';

export default function MetricCard({ label, value }) {
  return (
    <article className="metric-card" aria-label={`${label}: ${value}`}>
      <p className="metric-label">{label}</p>
      <p className="metric-value">{value}</p>
    </article>
  );
}
