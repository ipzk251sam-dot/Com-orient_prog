import React, { useState } from 'react';
import { Input } from '../ui';

export default {
  title: 'Design System/Atoms/Input',
  component: Input,
};

export const Default = () => {
  const [value, setValue] = useState('');
  return (
    <Input
      value={value}
      onChange={(e) => setValue(e.target.value)}
      placeholder="Введіть регіон, напр. Alaska..."
    />
  );
};

export const Disabled = () => (
  <Input value="Заблоковане поле" onChange={() => {}} disabled />
);