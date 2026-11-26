import React from 'react';
import { Badge } from '../ui';

export default {
  title: 'Design System/Atoms/Badge',
  component: Badge,
  args: {
    children: 'Статус',
    tone: 'neutral',
  },
  argTypes: {
    tone: {
      control: 'select',
      options: ['neutral', 'primary', 'success', 'warning', 'danger'],
    },
  },
};

export const AllTones = () => (
  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
    <Badge tone="neutral">Neutral</Badge>
    <Badge tone="primary">Primary</Badge>
    <Badge tone="success">Success</Badge>
    <Badge tone="warning">Warning</Badge>
    <Badge tone="danger">Danger</Badge>
  </div>
);