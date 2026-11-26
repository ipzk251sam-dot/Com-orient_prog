import React, { useMemo } from 'react';
import { useFilters } from '../context/FiltersContext';
import { useDebounce } from '../hooks/useDebounce';
import { useFetch } from '../hooks/useFetch';
import FilterForm from '../components/FilterForm';
import KpiCard from '../components/KpiCard';
import EarthquakeTable from '../components/EarthquakeTable';

export default function DashboardPage() {
  const { filters } = useFilters();
  const debouncedFilters = useDebounce(filters, 400);

  const apiUrl = useMemo(() => {
    const params = new URLSearchParams({
      format: 'geojson',
      minmagnitude: debouncedFilters.minMagnitude,
      limit: debouncedFilters.limit,
      orderby: debouncedFilters.orderBy,
    });
    return `https://earthquake.usgs.gov/fdsnws/event/1/query?${params.toString()}`;
  }, [debouncedFilters.minMagnitude, debouncedFilters.limit, debouncedFilters.orderBy]);

  const { data, loading, error } = useFetch(apiUrl);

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
    if (count === 0) {
      return { count: 0, maxMag: '0.0', avgMag: '0.0' };
    }

    const mags = filteredEvents.map((e) => e.properties.mag || 0);
    const maxMag = Math.max(...mags).toFixed(1);
    const avgMag = (mags.reduce((sum, val) => sum + val, 0) / count).toFixed(2);

    return { count, maxMag, avgMag };
  }, [filteredEvents]);

  return (
    <>
      <FilterForm />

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

      {loading && (
        <div className="status-message">⏳ Завантаження даних з USGS API...</div>
      )}

      {!loading && error && (
        <div className="status-message status-error">❌ Помилка: {error}</div>
      )}

      {!loading && !error && filteredEvents.length === 0 && (
        <div className="status-message">
          📭 За вашим запитом землетрусів не знайдено. Змініть фільтри або натисніть «Скинути фільтри».
        </div>
      )}

      {!loading && !error && filteredEvents.length > 0 && (
        <EarthquakeTable events={filteredEvents} />
      )}
    </>
  );
}