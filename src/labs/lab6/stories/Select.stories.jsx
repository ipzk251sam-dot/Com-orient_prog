import React, { useState } from 'react';
import { Select } from '../ui';

const sampleOptions = [
  { value: '0', label: 'Усі магнітуди' },
  { value: '2.5', label: 'Від 2.5' },
  { value: '4.5', label: 'Від 4.5' },
];

export default {
  title: 'Design System/Atoms/Select',
  component: Select,
};

export const Default = () => {
  const [val, setVal] = useState('2.5');
  return <Select value={val} onChange={(e) => setVal(e.target.value)} options={sampleOptions} />;
};