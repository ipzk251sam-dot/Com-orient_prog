import React from 'react';
import './atoms.css';

export default function Button({
  children,
  variant = 'primary', // 'primary' | 'secondary' | 'danger' | 'ghost'
  size = 'md', // 'sm' | 'md' | 'lg'
  disabled = false,
  type = 'button',
  onClick,
  ...rest
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`ds-btn ds-btn--${variant} ds-btn--${size}`}
      {...rest}
    >
      {children}
    </button>
  );
}