import React from 'react';
import './atoms.css';

export default function Badge({
  children,
  tone = 'neutral', // 'neutral' | 'primary' | 'success' | 'warning' | 'danger'
}) {
  return <span className={`ds-badge ds-badge--${tone}`}>{children}</span>;
}