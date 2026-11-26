import React from 'react';

export default function KpiCard({ title, value, subtitle, isPositive = true }) {
  const accentColor = isPositive ? '#27ae60' : '#e74c3c';

  return (
    <div className="kpi-card">
      <h4>{title}</h4>
      <div className="kpi-value">{value}</div>
      <div className="kpi-subtitle" style={{ color: accentColor }}>
        {subtitle}
      </div>
    </div>
  );
}