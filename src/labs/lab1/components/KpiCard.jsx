import React from 'react';

// Додайте "export default" перед function
export default function KpiCard({ title, value, change, isPositive }) {
  const changeColor = isPositive ? 'green' : 'red';

  return (
    <div className="kpi-card" style={{ flex: 1, backgroundColor: '#f9f9f9', border: '1px solid #ccc', borderRadius: '8px', padding: '1rem' }}>
      <h4 style={{ margin: '0 0 10px 0', color: '#555' }}>{title}</h4>
      <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{value}</div>
      <div style={{ color: changeColor, fontSize: '14px', marginTop: '5px' }}>
        {change} з минулої доби
      </div>
    </div>
  );
}