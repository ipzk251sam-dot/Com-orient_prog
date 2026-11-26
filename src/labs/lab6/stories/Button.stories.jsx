import React from 'react';
import { Button } from '../ui';

export default {
  title: 'Design System/Atoms/Button',
  component: Button,
  args: {
    children: 'Кнопка дії',
    variant: 'primary',
    size: 'md',
    disabled: false,
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'danger', 'ghost'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
};

export const Primary = {};
export const Secondary = { args: { variant: 'secondary', children: 'Вторинна' } };
export const Danger = { args: { variant: 'danger', children: 'Видалити' } };
export const Ghost = { args: { variant: 'ghost', children: 'Контурна' } };
export const Disabled = { args: { disabled: true, children: 'Неактивна' } };