import React, { useState, useEffect, useMemo } from 'react';
import KpiCard from './components/KpiCard';
import EarthquakeTable from './components/EarthquakeTable';
import './lab2.css';

export default function Lab2Dashboard() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: 'time', direction: 'desc' });

  useEffect(() => {
    fetch('https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson')
      .then(res => {
        if (!res.ok) throw new Error('Помилка завантаження даних мережі');
        return res.json();
      })
      .then(geoJson => {
        setData(geoJson.features || []);
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const sortedData = useMemo(() => {
    let sortableItems = [...data];
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        let aValue = a.properties[sortConfig.key];
        let bValue = b.properties[sortConfig.key];
        
        if (aValue === null) aValue = -999; 
        if (bValue === null) bValue = -999;

        if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return sortableItems;
  }, [data, sortConfig]);

  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const totalEvents = data.length;
  const maxMag = data.length > 0 ? Math.max(...data.map(d => d.properties.mag || 0)) : 0;

  if (loading) return <div className="status-message">⏳ Завантаження сейсмічних даних з USGS API...</div>;
  if (error) return <div className="status-message status-error">❌ Виникла помилка: {error}</div>;
  if (data.length === 0) return <div className="status-message">📭 Немає даних про землетруси за останню добу.</div>;

  return (
    <div className="lab2-dashboard">
      <h2>ЛР 2: Живі дані USGS (За добу)</h2>
      
      <div className="kpi-container">
        <KpiCard 
          title="Всього за добу" 
          value={totalEvents} 
          change="Реальні дані" 
          isPositive={true} 
        />
        <KpiCard 
          title="Макс. магнітуда" 
          value={maxMag.toFixed(1)} 
          change="Реальні дані" 
          isPositive={maxMag < 5} 
        />
      </div>

      <EarthquakeTable 
        data={sortedData} 
        requestSort={requestSort} 
        sortConfig={sortConfig} 
      />
    </div>
  );
}