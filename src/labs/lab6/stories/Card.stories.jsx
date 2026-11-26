import React from 'react';
import { Card, Badge } from '../ui';

export default {
  title: 'Design System/Molecules/Card',
  component: Card,
};

export const WithHeaderAndBadge = () => (
  <Card
    title="Сейсмічна активність"
    subtitle="Останні оновлення за вибраними параметрами"
    headerRight={<Badge tone="primary">Live</Badge>}
  >
    <p style={{ margin: 0 }}>Вміст картки зібрано через композицію пропсів та children.</p>
  </Card>
);