import React from 'react';
import './atoms.css';

export default function Spinner({ label = 'Завантаження...', size = 'md' }) {
  return (
    <div className={`ds-spinner-wrap ds-spinner--${size}`} role="status">
      <span className="ds-spinner-ring" aria-hidden="true" />
      <span className="ds-spinner-label">{label}</span>
    </div>
  );
}