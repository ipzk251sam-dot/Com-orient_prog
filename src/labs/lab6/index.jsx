import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { Badge, Button } from './ui';
import { store } from './store/store';
import { selectFavorites, selectIsDark, toggleTheme } from './store/dashboardSlice';
import DashboardPage from './pages/DashboardPage';
import EarthquakeDetailsPage from './pages/EarthquakeDetailsPage';
import './lab6.css';

function Lab6Shell() {
  const dispatch = useDispatch();
  const isDark = useSelector(selectIsDark);
  const favoritesCount = useSelector(selectFavorites).length;

  return (
    <div
      className="lab6-shell ds-root"
      data-ds-theme={isDark ? 'dark' : 'light'}
    >
      <div className="lab6-topbar">
        <div>
          <h2 className="lab6-title">ЛР 6: Дизайн-система та Storybook</h2>
          <div className="lab6-topbar-meta">
            <Badge tone="primary">Atomic Design</Badge>
            <Badge tone="neutral">Обрано: {favoritesCount}</Badge>
          </div>
        </div>

        <Button
          variant="secondary"
          onClick={() => dispatch(toggleTheme())}
        >
          {isDark ? 'Світла тема ☀️' : 'Темна тема 🌙'}
        </Button>
      </div>

      <Routes>
        <Route index element={<DashboardPage />} />
        <Route path="earthquake/:id" element={<EarthquakeDetailsPage />} />
        <Route path="*" element={<DashboardPage />} />
      </Routes>
    </div>
  );
}

export default function Lab6Root() {
  return (
    <Provider store={store}>
      <Lab6Shell />
    </Provider>
  );
}