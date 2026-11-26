import React from 'react';

export default function KpiCard({ title, value, change, isPositive }) {
  const changeColor = isPositive ? 'green' : 'red';

  return (
    <div style={{ flex: 1, backgroundColor: '#f9f9f9', border: '1px solid #ccc', borderRadius: '8px', padding: '1rem' }}>
      <h4 style={{ margin: '0 0 10px 0', color: '#555' }}>{title}</h4>
      <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{value}</div>
      <div style={{ color: changeColor, fontSize: '14px', marginTop: '5px' }}>
        {change}
      </div>
    </div>
  );
}