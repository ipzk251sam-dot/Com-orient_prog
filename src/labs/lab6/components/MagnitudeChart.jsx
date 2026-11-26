import React, { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { Card, Button } from '../ui';
import { selectChartType, selectIsDark, setChartType } from '../store/dashboardSlice';

const MAGNITUDE_BUCKETS = [
  { label: '< 2.0', min: -Infinity, max: 2.0, count: 0 },
  { label: '2.0–2.9', min: 2.0, max: 3.0, count: 0 },
  { label: '3.0–3.9', min: 3.0, max: 4.0, count: 0 },
  { label: '4.0–4.9', min: 4.0, max: 5.0, count: 0 },
  { label: '5.0–5.9', min: 5.0, max: 6.0, count: 0 },
  { label: '6.0+', min: 6.0, max: Infinity, count: 0 },
];

export default function MagnitudeChart({ events }) {
  const dispatch = useDispatch();
  const chartType = useSelector(selectChartType);
  const isDark = useSelector(selectIsDark);

  const distributionData = useMemo(() => {
    const buckets = MAGNITUDE_BUCKETS.map((b) => ({ ...b }));
    events.forEach((event) => {
      const mag = event?.properties?.mag;
      if (typeof mag !== 'number' || Number.isNaN(mag)) return;
      const bucket = buckets.find((b) => mag >= b.min && mag < b.max);
      if (bucket) bucket.count += 1;
    });
    return buckets;
  }, [events]);

  const axisColor = isDark ? '#94a3b8' : '#475569';
  const gridColor = isDark ? '#334155' : '#e2e8f0';

  const switcher = (
    <div className="ds-switcher-group">
      <Button
        size="sm"
        variant={chartType === 'bar' ? 'primary' : 'secondary'}
        onClick={() => dispatch(setChartType('bar'))}
      >
        Стовпчиковий
      </Button>
      <Button
        size="sm"
        variant={chartType === 'line' ? 'primary' : 'secondary'}
        onClick={() => dispatch(setChartType('line'))}
      >
        Лінійний
      </Button>
    </div>
  );

  return (
    <Card
      title="Розподіл подій за магнітудою"
      subtitle={`Поточна вибірка: ${events.length} подій`}
      headerRight={switcher}
    >
      <ResponsiveContainer width="100%" height={280}>
        {chartType === 'line' ? (
          <LineChart data={distributionData}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis dataKey="label" stroke={axisColor} />
            <YAxis allowDecimals={false} stroke={axisColor} />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="count"
              name="Кількість подій"
              stroke="#2563eb"
              strokeWidth={3}
              dot={{ r: 4 }}
            />
          </LineChart>
        ) : (
          <BarChart data={distributionData}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis dataKey="label" stroke={axisColor} />
            <YAxis allowDecimals={false} stroke={axisColor} />
            <Tooltip />
            <Bar
              dataKey="count"
              name="Кількість подій"
              fill="#2563eb"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        )}
      </ResponsiveContainer>
    </Card>
  );
}