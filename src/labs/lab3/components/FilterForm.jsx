import React, { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';

export default function FilterForm({ defaultValues, onFilterChange }) {
  const { control, reset, watch } = useForm({
    defaultValues,
  });

  // Відстежуємо будь-які зміни форми і передаємо їх у батьківський компонент
  useEffect(() => {
    const subscription = watch((values) => {
      onFilterChange(values);
    });
    return () => subscription.unsubscribe();
  }, [watch, onFilterChange]);

  const handleReset = () => {
    reset(defaultValues);
    onFilterChange(defaultValues);
  };

  return (
    <form className="filter-panel" onSubmit={(e) => e.preventDefault()}>
      <div className="filter-group">
        <label htmlFor="search">Пошук за регіоном:</label>
        <Controller
          name="search"
          control={control}
          render={({ field }) => (
            <input
              id="search"
              type="text"
              placeholder="Напр. California, Japan, Alaska..."
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />
      </div>

      <div className="filter-group">
        <label htmlFor="minMagnitude">Мін. магнітуда:</label>
        <Controller
          name="minMagnitude"
          control={control}
          render={({ field }) => (
            <select id="minMagnitude" value={field.value} onChange={field.onChange}>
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
        <label htmlFor="orderBy">Сортування API:</label>
        <Controller
          name="orderBy"
          control={control}
          render={({ field }) => (
            <select id="orderBy" value={field.value} onChange={field.onChange}>
              <option value="time">Спочатку найновіші</option>
              <option value="time-asc">Спочатку найстаріші</option>
              <option value="magnitude">Магнітуда (спадання)</option>
              <option value="magnitude-asc">Магнітуда (зростання)</option>
            </select>
          )}
        />
      </div>

      <div className="filter-group">
        <label htmlFor="limit">Кількість записів:</label>
        <Controller
          name="limit"
          control={control}
          render={({ field }) => (
            <select id="limit" value={field.value} onChange={field.onChange}>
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