import React, { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import {
  INITIAL_FILTERS,
  resetFilters,
  selectFilters,
  setFilters,
} from '../store/dashboardSlice';

export default function FilterForm() {
  const dispatch = useDispatch();
  const filters = useSelector(selectFilters);

  const { control, reset, watch } = useForm({
    defaultValues: filters,
  });

  useEffect(() => {
    const subscription = watch((values) => {
      dispatch(
        setFilters({
          search: values.search ?? '',
          minMagnitude: values.minMagnitude ?? '0',
          orderBy: values.orderBy ?? 'time',
          limit: values.limit ?? '25',
        })
      );
    });
    return () => subscription.unsubscribe();
  }, [watch, dispatch]);

  const handleReset = () => {
    reset(INITIAL_FILTERS);
    dispatch(resetFilters());
  };

  return (
    <form className="filter-panel" onSubmit={(e) => e.preventDefault()}>
      <div className="filter-group">
        <label htmlFor="lab5-search">Пошук за регіоном:</label>
        <Controller
          name="search"
          control={control}
          render={({ field }) => (
            <input
              id="lab5-search"
              type="text"
              placeholder="Напр. California, Japan, Alaska..."
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />
      </div>

      <div className="filter-group">
        <label htmlFor="lab5-minMag">Мін. магнітуда:</label>
        <Controller
          name="minMagnitude"
          control={control}
          render={({ field }) => (
            <select id="lab5-minMag" value={field.value} onChange={field.onChange}>
              <option value="0">Усі (від 0.0)</option>
              <option value="1">Від 1.0</option>
              <option value="2.5">Від 2.5</option>
              <option value="4.5">Від 4.5 (Відчутні)</option>
              <option value="6">Від 6.0 (Сильні)</option>
            </select>
          )}
        />
      </div>

      <div className="filter-group">
        <label htmlFor="lab5-orderBy">Сортування API:</label>
        <Controller
          name="orderBy"
          control={control}
          render={({ field }) => (
            <select id="lab5-orderBy" value={field.value} onChange={field.onChange}>
              <option value="time">Спочатку найновіші</option>
              <option value="time-asc">Спочатку найстаріші</option>
              <option value="magnitude">Магнітуда (спадання)</option>
              <option value="magnitude-asc">Магнітуда (зростання)</option>
            </select>
          )}
        />
      </div>

      <div className="filter-group">
        <label htmlFor="lab5-limit">Кількість записів:</label>
        <Controller
          name="limit"
          control={control}
          render={({ field }) => (
            <select id="lab5-limit" value={field.value} onChange={field.onChange}>
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
              <option value="100">100</option>
            </select>
          )}
        />
      </div>

      <div className="filter-actions">
        <button type="button" className="reset-btn" onClick={handleReset}>
          Скинути фільтри
        </button>
      </div>
    </form>
  );
}