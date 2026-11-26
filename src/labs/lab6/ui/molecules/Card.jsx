import React from 'react';
import './molecules.css';

export default function Card({
  title,
  subtitle,
  headerRight,
  children,
  padding = 'md', // 'sm' | 'md' | 'lg'
}) {
  return (
    <section className={`ds-card ds-card--pad-${padding}`}>
      {(title || subtitle || headerRight) && (
        <div className="ds-card__header">
          <div>
            {title && <h3 className="ds-card__title">{title}</h3>}
            {subtitle && <p className="ds-card__subtitle">{subtitle}</p>}
          </div>
          {headerRight && <div className="ds-card__actions">{headerRight}</div>}
        </div>
      )}
      <div className="ds-card__body">{children}</div>
    </section>
  );
}