import React, { useState } from 'react';
import KpiCard from './components/KpiCard';
import Counter from './components/Counter';
import ToggleSection from './components/ToggleSection';
import FilteredList from './components/FilteredList';
import './lab1.css';

export default function Lab1Dashboard() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  return (
    <div className={`lab1-dashboard ${isDarkMode ? 'dark-mode' : ''}`}>
      <h2>ЛР 1: Каркас дашборду (USGS Earthquakes)</h2>
      
      <div className="kpi-container">
        <KpiCard title="Всього за добу" value="142" change="+12" isPositive={false} />
        <KpiCard title="Макс. магнітуда" value="6.1" change="-0.4" isPositive={true} />
        <KpiCard title="Активні регіони" value="8" change="Без змін" isPositive={true} />
      </div>

      <div className="widgets-grid">
        <Counter />
        <ToggleSection 
          isDarkMode={isDarkMode} 
          onToggle={() => setIsDarkMode(!isDarkMode)} 
        />
        <div className="full-width">
          <FilteredList />
        </div>
      </div>
    </div>
  );
}