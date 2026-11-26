import React from 'react';
import { Spinner } from '../ui';

export default {
  title: 'Design System/Atoms/Spinner',
  component: Spinner,
};

export const Medium = () => <Spinner label="Завантаження даних..." size="md" />;
export const Large = () => <Spinner label="Оновлення вибірки..." size="lg" />;