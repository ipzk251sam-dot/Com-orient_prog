import React from 'react';
import './atoms.css';

export default function Select({
  id,
  value,
  onChange,
  options = [],
  disabled = false,
  ...rest
}) {
  return (
    <select
      id={id}
      value={value}
      onChange={onChange}
      disabled={disabled}
      className="ds-select"
      {...rest}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}