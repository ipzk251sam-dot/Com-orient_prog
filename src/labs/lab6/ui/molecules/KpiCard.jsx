import React from 'react';
import Card from './Card';
import Badge from '../atoms/Badge';
import './molecules.css';

export default function KpiCard({
  title,
  value,
  meta,
  badgeText,
  badgeTone = 'neutral',
}) {
  return (
    <Card padding="md">
      <div className="ds-kpi">
        <div className="ds-kpi__top">
          <span className="ds-kpi__title">{title}</span>
          {badgeText && <Badge tone={badgeTone}>{badgeText}</Badge>}
        </div>
        <div className="ds-kpi__value">{value}</div>
        {meta && <div className="ds-kpi__meta">{meta}</div>}
      </div>
    </Card>
  );
}