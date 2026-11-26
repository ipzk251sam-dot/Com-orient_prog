import React from 'react';
import './atoms.css';

export default function Input({
  id,
  value,
  onChange,
  placeholder = '',
  type = 'text',
  disabled = false,
  ...rest
}) {
  return (
    <input
      id={id}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      disabled={disabled}
      className="ds-input"
      {...rest}
    />
  );
}