import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { selectFavorites, toggleFavorite } from '../store/dashboardSlice';

export default function EarthquakeTable({ events }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const favorites = useSelector(selectFavorites);

  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Обране</th>
            <th>Регіон (Місце)</th>
            <th>Магнітуда</th>
            <th>Час події</th>
            <th>Статус</th>
            <th>Деталі</th>
          </tr>
        </thead>
        <tbody>
          {events.map((event) => {
            const isFav = favorites.includes(event.id);
            const targetUrl = `/lab5/earthquake/${encodeURIComponent(event.id)}`;

            return (
              <tr
                key={event.id}
                className="clickable-row"
                onClick={() => navigate(targetUrl)}
              >
                <td onClick={(e) => e.stopPropagation()}>
                  <button
                    type="button"
                    className={`fav-btn ${isFav ? 'is-favorite' : ''}`}
                    onClick={() => dispatch(toggleFavorite(event.id))}
                    aria-label={
                      isFav ? 'Видалити з обраного' : 'Додати в обране'
                    }
                    title={isFav ? 'Видалити з обраного' : 'Додати в обране'}
                  >
                    {isFav ? '★' : '☆'}
                  </button>
                </td>
                <td>{event.properties.place || 'Невідомий регіон'}</td>
                <td>
                  <strong>
                    {event.properties.mag !== null && event.properties.mag !== undefined
                      ? event.properties.mag.toFixed(2)
                      : '—'}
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