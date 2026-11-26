import React from 'react';

export default function EarthquakeTable({ events }) {
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Регіон (Місце)</th>
            <th>Магнітуда</th>
            <th>Глибина (км)</th>
            <th>Час події</th>
            <th>Статус</th>
          </tr>
        </thead>
        <tbody>
          {events.map((event) => {
            const depth = event.geometry?.coordinates?.[2];
            return (
              <tr key={event.id}>
                <td>{event.properties.place || 'Невідомий регіон'}</td>
                <td>
                  <strong>{event.properties.mag !== null ? event.properties.mag.toFixed(2) : '—'}</strong>
                </td>
                <td>{depth !== undefined ? depth.toFixed(1) : '—'}</td>
                <td>{new Date(event.properties.time).toLocaleString()}</td>
                <td>{event.properties.status}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}