import React, { useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Badge, Button, Card, Spinner } from '../ui';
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

  const backButton = (
    <Link className="lab6-link-btn" to="/lab6">
      <Button variant="secondary">← Назад до дашборду</Button>
    </Link>
  );

  if (loading) {
    return (
      <div className="lab6-stack">
        <div>{backButton}</div>
        <Card>
          <Spinner label="Завантаження деталей події..." size="lg" />
        </Card>
      </div>
    );
  }

  const props = data?.properties;
  const coords = data?.geometry?.coordinates;

  if (error || !props || !Array.isArray(coords)) {
    return (
      <div className="lab6-stack">
        <div>{backButton}</div>
        <Card title="Подію не знайдено">
          <p className="lab6-error-text">
            Запис з ідентифікатором <code>{id}</code> відсутній у базі USGS або некоректний.
          </p>
        </Card>
      </div>
    );
  }

  const [longitude, latitude, depth] = coords;

  return (
    <div className="lab6-stack">
      <div className="lab6-details-toolbar">
        {backButton}
        <Button
          variant={isFavorite ? 'primary' : 'secondary'}
          onClick={() => dispatch(toggleFavorite(id))}
        >
          {isFavorite ? '★ В обраному' : '☆ Додати в обране'}
        </Button>
      </div>

      <Card
        title={props.title || props.place || 'Деталі землетрусу'}
        subtitle={`ID: ${data.id}`}
        headerRight={
          <Badge tone={props.mag >= 5 ? 'danger' : 'primary'}>
            M {props.mag !== null && props.mag !== undefined ? props.mag.toFixed(1) : '—'}
          </Badge>
        }
      >
        <div className="lab6-details-grid">
          <Card padding="sm">
            <div className="lab6-meta-label">Регіон</div>
            <div className="lab6-meta-value">{props.place || '—'}</div>
          </Card>

          <Card padding="sm">
            <div className="lab6-meta-label">Глибина осередку</div>
            <div className="lab6-meta-value">
              {depth !== undefined ? `${depth.toFixed(2)} км` : '—'}
            </div>
          </Card>

          <Card padding="sm">
            <div className="lab6-meta-label">Координати (Широта / Довгота)</div>
            <div className="lab6-meta-value">
              {latitude !== undefined && longitude !== undefined
                ? `${latitude.toFixed(4)}°, ${longitude.toFixed(4)}°`
                : '—'}
            </div>
          </Card>

          <Card padding="sm">
            <div className="lab6-meta-label">Час події</div>
            <div className="lab6-meta-value">
              {new Date(props.time).toLocaleString()}
            </div>
          </Card>

          <Card padding="sm">
            <div className="lab6-meta-label">Тип магнітуди</div>
            <div className="lab6-meta-value">{props.magType || '—'}</div>
          </Card>

          <Card padding="sm">
            <div className="lab6-meta-label">Попередження про цунамі</div>
            <div className="lab6-meta-value">
              {props.tsunami === 1 ? 'Так (Активне)' : 'Ні'}
            </div>
          </Card>

          <Card padding="sm">
            <div className="lab6-meta-label">Кількість станцій (nst)</div>
            <div className="lab6-meta-value">{props.nst ?? '—'}</div>
          </Card>

          <Card padding="sm">
            <div className="lab6-meta-label">Статус перевірки</div>
            <div className="lab6-meta-value">{props.status || '—'}</div>
          </Card>
        </div>

        {props.url && (
          <div className="lab6-details-footer">
            <a href={props.url} target="_blank" rel="noreferrer">
              Відкрити офіційну картку на USGS.gov ↗
            </a>
          </div>
        )}
      </Card>
    </div>
  );
}