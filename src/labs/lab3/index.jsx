import React, { useState, useMemo, useCallback } from 'react';
import { useDebounce } from './hooks/useDebounce';
import { useFetch } from './hooks/useFetch';
import FilterForm from './components/FilterForm';
import KpiCard from './components/KpiCard';
import EarthquakeTable from './components/EarthquakeTable';
import './lab3.css';

const INITIAL_FILTERS = {
  search: '',
  minMagnitude: '2.5',
  orderBy: 'time',
  limit: '25',
};

export default function Lab3Dashboard() {
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  // Затримуємо зміну параметрів на 400 мс перед запитом / фільтрацією
  const debouncedFilters = useDebounce(filters, 400);

  // Формуємо URL запиту до USGS API на основі debounced-параметрів
  const apiUrl = useMemo(() => {
    const params = new URLSearchParams({
      format: 'geojson',
      minmagnitude: debouncedFilters.minMagnitude,
      limit: debouncedFilters.limit,
      orderby: debouncedFilters.orderBy,
    });
    return `https://earthquake.usgs.gov/fdsnws/event/1/query?${params.toString()}`;
  }, [debouncedFilters.minMagnitude, debouncedFilters.limit, debouncedFilters.orderBy]);

  // Отримуємо дані через власний хук useFetch
  const { data, loading, error } = useFetch(apiUrl);

  // Додаткова фільтрація за текстовим пошуком регіону (після debounce)
  const filteredEvents = useMemo(() => {
    const features = data?.features || [];
    const query = debouncedFilters.search.trim().toLowerCase();

    if (!query) return features;

    return features.filter((event) =>
      event.properties.place?.toLowerCase().includes(query)
    );
  }, [data, debouncedFilters.search]);

  // Перерахунок живих KPI на основі поточної вибірки
  const kpiStats = useMemo(() => {
    const count = filteredEvents.length;
    if (count === 0) {
      return { count: 0, maxMag: '0.0', avgMag: '0.0' };
    }

    const mags = filteredEvents.map((e) => e.properties.mag || 0);
    const maxMag = Math.max(...mags).toFixed(1);
    const avgMag = (mags.reduce((sum, val) => sum + val, 0) / count).toFixed(2);

    return { count, maxMag, avgMag };
  }, [filteredEvents]);

  const handleFilterChange = useCallback((newValues) => {
    setFilters(newValues);
  }, []);

  return (
    <div className="lab3-dashboard">
      <h2>ЛР 3: Керований пошук та власні хуки (USGS API)</h2>

      {/* Панель контрольованих фільтрів */}
      <FilterForm
        defaultValues={INITIAL_FILTERS}
        onFilterChange={handleFilterChange}
      />

      {/* Живі KPI-картки */}
      <div className="kpi-container">
        <KpiCard
          title="Знайдено подій"
          value={loading ? '...' : kpiStats.count}
          subtitle={`Ліміт запиту: ${debouncedFilters.limit}`}
          isPositive={true}
        />
        <KpiCard
          title="Макс. магнітуда"
          value={loading ? '...' : kpiStats.maxMag}
          subtitle={`Фільтр: від ${debouncedFilters.minMagnitude}`}
          isPositive={Number(kpiStats.maxMag) < 5}
        />
        <KpiCard
          title="Середня магнітуда"
          value={loading ? '...' : kpiStats.avgMag}
          subtitle="По поточній вибірці"
          isPositive={true}
        />
      </div>

      {/* Умовний рендеринг станів: Loading / Error / Empty / Data */}
      {loading && (
        <div className="status-message">⏳ Завантаження даних з USGS API...</div>
      )}

      {!loading && error && (
        <div className="status-message status-error">❌ Помилка: {error}</div>
      )}

      {!loading && !error && filteredEvents.length === 0 && (
        <div className="status-message">
          📭 За вашим запитом землетрусів не знайдено. Спробуйте змінити критерії або натисніть «Скинути фільтри».
        </div>
      )}

      {!loading && !error && filteredEvents.length > 0 && (
        <EarthquakeTable events={filteredEvents} />
      )}
    </div>
  );
}