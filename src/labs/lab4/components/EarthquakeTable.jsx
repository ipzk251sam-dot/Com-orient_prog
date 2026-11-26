import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function EarthquakeTable({ events }) {
  const navigate = useNavigate();

  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Регіон (Місце)</th>
            <th>Магнітуда</th>
            <th>Час події</th>
            <th>Статус</th>
            <th>Деталі</th>
          </tr>
        </thead>
        <tbody>
          {events.map((event) => {
            const targetUrl = `/lab4/earthquake/${encodeURIComponent(event.id)}`;
            return (
              <tr
                key={event.id}
                className="clickable-row"
                onClick={() => navigate(targetUrl)}
              >
                <td>{event.properties.place || 'Невідомий регіон'}</td>
                <td>
                  <strong>
                    {event.properties.mag !== null ? event.properties.mag.toFixed(2) : '—'}
                  </strong>
                </td>
                <td>{new Date(event.properties.time).toLocaleString()}</td>
                <td>{event.properties.status}</td>
                <td onClick={(e) => e.stopPropagation()}>
                  <Link className="details-link" to={targetUrl}>
                    Відкрити →
                  </Link>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}