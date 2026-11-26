import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { FiltersProvider } from './context/FiltersContext';
import DashboardPage from './pages/DashboardPage';
import EarthquakeDetailsPage from './pages/EarthquakeDetailsPage';
import './lab4.css';

function Lab4Shell() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className={`lab4-dashboard ${isDark ? 'dark-theme' : 'light-theme'}`}>
      <div className="lab4-header">
        <h2>ЛР 4: Багатосторінковість, Drill-down та Context</h2>
        <button
          type="button"
          className="theme-toggle-btn"
          onClick={toggleTheme}
        >
          {isDark ? 'Світла тема ☀️' : 'Темна тема 🌙'}
        </button>
      </div>

      <Routes>
        <Route index element={<DashboardPage />} />
        <Route path="earthquake/:id" element={<EarthquakeDetailsPage />} />
        <Route path="*" element={<DashboardPage />} />
      </Routes>
    </div>
  );
}

export default function Lab4Root() {
  return (
    <ThemeProvider>
      <FiltersProvider>
        <Lab4Shell />
      </FiltersProvider>
    </ThemeProvider>
  );
}