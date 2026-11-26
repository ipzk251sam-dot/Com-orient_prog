import React from 'react';
import { KpiCard } from '../ui';

export default {
  title: 'Design System/Molecules/KpiCard',
  component: KpiCard,
  args: {
    title: 'Макс. магнітуда',
    value: '5.8',
    meta: 'Порогове значення',
    badgeText: 'Увага',
    badgeTone: 'warning',
  },
  argTypes: {
    badgeTone: {
      control: 'select',
      options: ['neutral', 'primary', 'success', 'warning', 'danger'],
    },
  },
  decorators: [
    (Story) => (
      <div
        className="ds-root"
        data-ds-theme="light"
        style={{ padding: '24px', background: 'var(--ds-bg-canvas)' }}
      >
        <Story />
      </div>
    ),
  ],
};

export const Playground = {};

export const Variants = () => (
  <div
    className="ds-root"
    data-ds-theme="light"
    style={{
      padding: '24px',
      background: 'var(--ds-bg-canvas)',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: '16px',
    }}
  >
    <KpiCard title="Всього подій" value={128} meta="Ліміт: 150" badgeText="Активно" badgeTone="primary" />
    <KpiCard title="Макс. магнітуда" value="5.8" meta="Порогове значення" badgeText="Увага" badgeTone="warning" />
    <KpiCard title="Критичний рівень" value="7.1" meta="Потребує перевірки" badgeText="Висока" badgeTone="danger" />
  </div>
);