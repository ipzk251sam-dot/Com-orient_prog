import React from 'react';
import Card from '../molecules/Card';
import FormField from '../molecules/FormField';
import Input from '../atoms/Input';
import Select from '../atoms/Select';
import Button from '../atoms/Button';
import './organisms.css';

export default function FilterPanel({
  searchValue,
  onSearchChange,
  searchPlaceholder = 'Пошук...',
  selectFields = [],
  onReset,
}) {
  return (
    <Card padding="md">
      <form className="ds-filter-grid" onSubmit={(e) => e.preventDefault()}>
        <FormField label="Пошук за регіоном" htmlFor="ds-filter-search">
          <Input
            id="ds-filter-search"
            value={searchValue}
            onChange={onSearchChange}
            placeholder={searchPlaceholder}
          />
        </FormField>

        {selectFields.map((field) => (
          <FormField key={field.name} label={field.label} htmlFor={field.id}>
            <Select
              id={field.id}
              value={field.value}
              onChange={field.onChange}
              options={field.options}
            />
          </FormField>
        ))}

        <div className="ds-filter-actions">
          <Button variant="secondary" onClick={onReset}>
            Скинути фільтри
          </Button>
        </div>
      </form>
    </Card>
  );
}