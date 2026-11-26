import React, { useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Button,
  Card,
  DataTable,
  FilterPanel,
  KpiCard,
  Spinner,
} from '../ui';
import {
  cacheResponse,
  resetFilters,
  selectCachedData,
  selectFavorites,
  selectFilters,
  setFilters,
  toggleFavorite,
} from '../store/dashboardSlice';
import { useDebounce } from '../hooks/useDebounce';
import { useFetch } from '../hooks/useFetch';
import MagnitudeChart from '../components/MagnitudeChart';

const MAGNITUDE_OPTIONS = [
  { value: '0', label: 'Усі (від 0.0)' },
  { value: '1', label: 'Від 1.0' },
  { value: '2.5', label: 'Від 2.5' },
  { value: '4.5', label: 'Від 4.5 (Відчутні)' },
  { value: '6', label: 'Від 6.0 (Сильні)' },
];

const ORDER_OPTIONS = [
  { value: 'time', label: 'Спочатку найновіші' },
  { value: 'time-asc', label: 'Спочатку найстаріші' },
  { value: 'magnitude', label: 'Магнітуда (спадання)' },
  { value: 'magnitude-asc', label: 'Магнітуда (зростання)' },
];

const LIMIT_OPTIONS = [
  { value: '10', label: '10' },
  { value: '25', label: '25' },
  { value: '50', label: '50' },
  { value: '100', label: '100' },
];

export default function DashboardPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const filters = useSelector(selectFilters);
  const favorites = useSelector(selectFavorites);

  const debouncedFilters = useDebounce(filters, 400);

  const apiUrl = useMemo(() => {
    const params = new URLSearchParams({
      format: 'geojson',
      minmagnitude: debouncedFilters.minMagnitude,
      limit: debouncedFilters.limit,
      orderby: debouncedFilters.orderBy,
    });
    return `https://earthquake.usgs.gov/fdsnws/event/1/query?${params.toString()}`;
  }, [
    debouncedFilters.minMagnitude,
    debouncedFilters.limit,
    debouncedFilters.orderBy,
  ]);

  const cachedData = useSelector(selectCachedData(apiUrl));

  const handleCache = useCallback(
    (url, json) => {
      dispatch(cacheResponse({ url, data: json }));
    },
    [dispatch]
  );

  const { data, loading, error } = useFetch(apiUrl, {
    cachedData,
    onCache: handleCache,
  });

  const filteredEvents = useMemo(() => {
    const features = data?.features || [];
    const query = debouncedFilters.search.trim().toLowerCase();
    if (!query) return features;
    return features.filter((event) =>
      event.properties.place?.toLowerCase().includes(query)
    );
  }, [data, debouncedFilters.search]);

  const kpiStats = useMemo(() => {
    const count = filteredEvents.length;
    if (count === 0) return { count: 0, maxMag: '0.0', avgMag: '0.0' };
    const mags = filteredEvents.map((e) => e.properties.mag || 0);
    const maxMag = Math.max(...mags).toFixed(1);
    const avgMag = (mags.reduce((acc, v) => acc + v, 0) / count).toFixed(2);
    return { count, maxMag, avgMag };
  }, [filteredEvents]);

  const selectFields = [
    {
      name: 'minMagnitude',
      id: 'lab6-min-mag',
      label: 'Мін. магнітуда',
      value: filters.minMagnitude,
      options: MAGNITUDE_OPTIONS,
      onChange: (e) => dispatch(setFilters({ minMagnitude: e.target.value })),
    },
    {
      name: 'orderBy',
      id: 'lab6-order-by',
      label: 'Сортування API',
      value: filters.orderBy,
      options: ORDER_OPTIONS,
      onChange: (e) => dispatch(setFilters({ orderBy: e.target.value })),
    },
    {
      name: 'limit',
      id: 'lab6-limit',
      label: 'Кількість записів',
      value: filters.limit,
      options: LIMIT_OPTIONS,
      onChange: (e) => dispatch(setFilters({ limit: e.target.value })),
    },
  ];

  const columns = [
    {
      key: 'fav',
      header: 'Обране',
      render: (row) => {
        const isFav = favorites.includes(row.id);
        return (
          <span onClick={(e) => e.stopPropagation()}>
            <Button
              size="sm"
              variant={isFav ? 'primary' : 'ghost'}
              onClick={() => dispatch(toggleFavorite(row.id))}
            >
              {isFav ? '★' : '☆'}
            </Button>
          </span>
        );
      },
    },
    {
      key: 'place',
      header: 'Регіон',
      render: (row) => row.properties.place || 'Невідомий регіон',
    },
    {
      key: 'mag',
      header: 'Магнітуда',
      render: (row) =>
        row.properties.mag !== null && row.properties.mag !== undefined
          ? row.properties.mag.toFixed(2)
          : '—',
    },
    {
      key: 'time',
      header: 'Час події',
      render: (row) => new Date(row.properties.time).toLocaleString(),
    },
    {
      key: 'status',
      header: 'Статус',
      render: (row) => row.properties.status,
    },
  ];

  const maxMagNum = Number(kpiStats.maxMag);

  return (
    <div className="lab6-stack">
      <FilterPanel
        searchValue={filters.search}
        onSearchChange={(e) => dispatch(setFilters({ search: e.target.value }))}
        searchPlaceholder="Напр. California, Japan, Alaska..."
        selectFields={selectFields}
        onReset={() => dispatch(resetFilters())}
      />

      <div className="lab6-kpi-grid">
        <KpiCard
          title="Знайдено подій"
          value={loading ? '—' : kpiStats.count}
          meta={`Ліміт запиту: ${debouncedFilters.limit}`}
          badgeText="Вибірка"
          badgeTone="primary"
        />
        <KpiCard
          title="Макс. магнітуда"
          value={loading ? '—' : kpiStats.maxMag}
          meta={`Поріг: від ${debouncedFilters.minMagnitude}`}
          badgeText={maxMagNum >= 5 ? 'Висока' : 'Норма'}
          badgeTone={maxMagNum >= 5 ? 'danger' : 'success'}
        />
        <KpiCard
          title="В обраному"
          value={favorites.length}
          meta={`Середня магнітуда: ${loading ? '—' : kpiStats.avgMag}`}
          badgeText="Збережено"
          badgeTone="warning"
        />
      </div>

      {loading && (
        <Card>
          <Spinner label="Завантаження даних з USGS API..." size="lg" />
        </Card>
      )}

      {!loading && error && (
        <Card title="Помилка завантаження">
          <p className="lab6-error-text">{error}</p>
        </Card>
      )}

      {!loading && !error && filteredEvents.length === 0 && (
        <Card title="Подій не знайдено">
          <p className="lab6-muted-text">
            Змініть параметри фільтрації або натисніть «Скинути фільтри».
          </p>
        </Card>
      )}

      {!loading && !error && filteredEvents.length > 0 && (
        <>
          <MagnitudeChart events={filteredEvents} />
          <DataTable
            columns={columns}
            rows={filteredEvents}
            rowKey={(row) => row.id}
            onRowClick={(row) =>
              navigate(`/lab6/earthquake/${encodeURIComponent(row.id)}`)
            }
          />
        </>
      )}
    </div>
  );
}