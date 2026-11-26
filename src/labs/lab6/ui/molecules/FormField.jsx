import React from 'react';
import './molecules.css';

export default function FormField({ label, htmlFor, error, children }) {
  return (
    <div className="ds-field">
      {label && (
        <label className="ds-field__label" htmlFor={htmlFor}>
          {label}
        </label>
      )}
      {children}
      {error && <span className="ds-field__error">{error}</span>}
    </div>
  );
}