import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { store } from './store/store';
import { selectFavorites, selectIsDark, toggleTheme } from './store/dashboardSlice';
import DashboardPage from './pages/DashboardPage';
import EarthquakeDetailsPage from './pages/EarthquakeDetailsPage';
import './lab5.css';

function Lab5Shell() {
  const dispatch = useDispatch();
  const isDark = useSelector(selectIsDark);
  const favoritesCount = useSelector(selectFavorites).length;

  return (
    <div className={`lab5-dashboard ${isDark ? 'dark-theme' : 'light-theme'}`}>
      <div className="lab5-header">
        <div>
          <h2>ЛР 5: Redux Toolkit та Інтерактивні графіки</h2>
          <span className="favorites-counter">Обраних подій: {favoritesCount}</span>
        </div>

        <button
          type="button"
          className="theme-toggle-btn"
          onClick={() => dispatch(toggleTheme())}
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

export default function Lab5Root() {
  return (
    <Provider store={store}>
      <Lab5Shell />
    </Provider>
  );
}