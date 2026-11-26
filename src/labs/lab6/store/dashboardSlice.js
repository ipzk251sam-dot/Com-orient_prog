import { createSlice } from '@reduxjs/toolkit';

export const INITIAL_FILTERS = {
  search: '',
  minMagnitude: '2.5',
  orderBy: 'time',
  limit: '25',
};

const initialState = {
  filters: INITIAL_FILTERS,
  theme: 'light',
  favorites: [],
  chartType: 'bar',
  cache: {},
};

const dashboardSlice = createSlice({
  name: 'lab6Dashboard',
  initialState,
  reducers: {
    setFilters(state, action) {
      state.filters = {
        ...state.filters,
        ...action.payload,
      };
    },
    resetFilters(state) {
      state.filters = INITIAL_FILTERS;
    },
    toggleTheme(state) {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    },
    toggleFavorite(state, action) {
      const eventId = action.payload;
      if (!eventId) return;
      const exists = state.favorites.includes(eventId);
      if (exists) {
        state.favorites = state.favorites.filter((id) => id !== eventId);
      } else {
        state.favorites.push(eventId);
      }
    },
    setChartType(state, action) {
      if (action.payload === 'bar' || action.payload === 'line') {
        state.chartType = action.payload;
      }
    },
    cacheResponse(state, action) {
      const { url, data } = action.payload;
      if (url && data) {
        state.cache[url] = data;
      }
    },
  },
});

export const {
  setFilters,
  resetFilters,
  toggleTheme,
  toggleFavorite,
  setChartType,
  cacheResponse,
} = dashboardSlice.actions;

export const selectFilters = (state) => state.lab6Dashboard.filters;
export const selectIsDark = (state) => state.lab6Dashboard.theme === 'dark';
export const selectFavorites = (state) => state.lab6Dashboard.favorites;
export const selectIsFavorite = (eventId) => (state) =>
  state.lab6Dashboard.favorites.includes(eventId);
export const selectChartType = (state) => state.lab6Dashboard.chartType;
export const selectCachedData = (url) => (state) =>
  url ? state.lab6Dashboard.cache[url] ?? null : null;

export default dashboardSlice.reducer;