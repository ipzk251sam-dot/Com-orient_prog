import React from 'react';

export default function EarthquakeTable({ data, requestSort, sortConfig }) {
  const getSortIndicator = (key) => {
    if (sortConfig.key === key) {
      return sortConfig.direction === 'asc' ? ' ↑' : ' ↓';
    }
    return '';
  };

  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th onClick={() => requestSort('place')}>Регіон (Місце) {getSortIndicator('place')}</th>
            <th onClick={() => requestSort('mag')}>Магнітуда {getSortIndicator('mag')}</th>
            <th onClick={() => requestSort('time')}>Час {getSortIndicator('time')}</th>
            <th>Статус</th>
          </tr>
        </thead>
        <tbody>
          {data.map(event => (
            <tr key={event.id}>
              <td>{event.properties.place}</td>
              <td><strong>{event.properties.mag?.toFixed(2)}</strong></td>
              <td>{new Date(event.properties.time).toLocaleString()}</td>
              <td>{event.properties.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}