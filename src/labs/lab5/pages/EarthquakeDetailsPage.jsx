import React, { useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  cacheResponse,
  selectCachedData,
  selectIsFavorite,
  toggleFavorite,
} from '../store/dashboardSlice';
import { useFetch } from '../hooks/useFetch';

export default function EarthquakeDetailsPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const isFavorite = useSelector(selectIsFavorite(id));

  const detailUrl = id
    ? `https://earthquake.usgs.gov/fdsnws/event/1/query?eventid=${encodeURIComponent(id)}&format=geojson`
    : null;

  const cachedData = useSelector(selectCachedData(detailUrl));

  const handleCache = useCallback(
    (url, json) => {
      dispatch(cacheResponse({ url, data: json }));
    },
    [dispatch]
  );

  const { data, loading, error } = useFetch(detailUrl, {
    cachedData,
    onCache: handleCache,
  });

  if (loading) {
    return (
      <div className="details-wrapper">
        <Link className="back-link" to="/lab5">← Назад до дашборду</Link>
        <div className="status-message">⏳ Завантаження деталей землетрусу...</div>
      </div>
    );
  }

  const props = data?.properties;
  const coords = data?.geometry?.coordinates;

  if (error || !props || !Array.isArray(coords)) {
    return (
      <div className="details-wrapper">
        <Link className="back-link" to="/lab5">← Назад до дашборду</Link>
        <div className="status-message status-error">
          <h3>⚠️ Подію не знайдено</h3>
          <p>
            Запис з ідентифікатором <code>{id}</code> відсутній у базі USGS або некоректний.
          </p>
        </div>
      </div>
    );
  }

  const [longitude, latitude, depth] = coords;

  return (
    <div className="details-wrapper">
      <div className="details-top-bar">
        <Link className="back-link" to="/lab5">← Назад до дашборду</Link>
        <button
          type="button"
          className={`fav-toggle-btn ${isFavorite ? 'is-favorite' : ''}`}
          onClick={() => dispatch(toggleFavorite(id))}
        >
          {isFavorite ? '★ В обраному (Видалити)' : '☆ Додати в обране'}
        </button>
      </div>

      <div className="details-card">
        <div className="details-header">
          <div>
            <span className="event-id">ID: {data.id}</span>
            <h3>{props.title || props.place || 'Деталі землетрусу'}</h3>
          </div>
          <div className="mag-badge">
            M {props.mag !== null && props.mag !== undefined ? props.mag.toFixed(1) : '—'}
          </div>
        </div>

        <div className="details-grid">
          <div className="detail-item">
            <span className="detail-label">Регіон</span>
            <span className="detail-value">{props.place || '—'}</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">Глибина осередку</span>
            <span className="detail-value">
              {depth !== undefined ? `${depth.toFixed(2)} км` : '—'}
            </span>
          </div>

          <div className="detail-item">
            <span className="detail-label">Широта / Довгота</span>
            <span className="detail-value">
              {latitude !== undefined && longitude !== undefined
                ? `${latitude.toFixed(4)}°, ${longitude.toFixed(4)}°`
                : '—'}
            </span>
          </div>

          <div className="detail-item">
            <span className="detail-label">Час події</span>
            <span className="detail-value">{new Date(props.time).toLocaleString()}</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">Тип магнітуди</span>
            <span className="detail-value">{props.magType || '—'}</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">Попередження про цунамі</span>
            <span className="detail-value">
              {props.tsunami === 1 ? 'Так (Активне)' : 'Ні'}
            </span>
          </div>

          <div className="detail-item">
            <span className="detail-label">Кількість станцій (nst)</span>
            <span className="detail-value">{props.nst ?? '—'}</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">Статус перевірки</span>
            <span className="detail-value">{props.status || '—'}</span>
          </div>
        </div>

        {props.url && (
          <div className="details-footer">
            <a href={props.url} target="_blank" rel="noreferrer">
              Відкрити офіційну картку на USGS.gov ↗
            </a>
          </div>
        )}
      </div>
    </div>
  );
}