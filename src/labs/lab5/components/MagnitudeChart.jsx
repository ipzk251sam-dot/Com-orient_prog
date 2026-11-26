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
import { selectChartType, selectIsDark, setChartType } from '../store/dashboardSlice';

const MAGNITUDE_BUCKETS = [
  { label: '< 2.0', min: -Infinity, max: 2.0, count: 0 },
  { label: '2.0–2.9', min: 2.0, max: 3.0, count: 0 },
  { label: '3.0–3.9', min: 3.0, max: 4.0, count: 0 },
  { label: '4.0–4.9', min: 4.0, max: 5.0, count: 0 },
  { label: '5.0–5.9', min: 5.0, max: 6.0, count: 0 },
  { label: '6.0+', min: 6.0, max: Infinity, count: 0 },
];

export default function MagnitudeChart({ events, chartType: propChartType }) {
  const dispatch = useDispatch();
  const storeChartType = useSelector(selectChartType);
  const isDark = useSelector(selectIsDark);

  const activeType = propChartType || storeChartType;

  const distributionData = useMemo(() => {
    const buckets = MAGNITUDE_BUCKETS.map((b) => ({ ...b }));

    events.forEach((event) => {
      const mag = event?.properties?.mag;
      if (typeof mag !== 'number' || Number.isNaN(mag)) return;

      const bucket = buckets.find((b) => mag >= b.min && mag < b.max);
      if (bucket) {
        bucket.count += 1;
      }
    });

    return buckets;
  }, [events]);

  const axisColor = isDark ? '#cbd5e1' : '#475569';
  const gridColor = isDark ? '#334155' : '#e2e8f0';
  const primaryColor = '#3498db';

  return (
    <div className="chart-card">
      <div className="chart-header">
        <div>
          <h3>Розподіл подій за магнітудою</h3>
          <span className="chart-subtitle">
            Оновлено за поточною вибіркою ({events.length} подій)
          </span>
        </div>

        <div className="chart-switcher" role="group" aria-label="Тип графіка">
          <button
            type="button"
            className={`chart-type-btn ${activeType === 'bar' ? 'active' : ''}`}
            onClick={() => dispatch(setChartType('bar'))}
          >
            Стовпчиковий
          </button>
          <button
            type="button"
            className={`chart-type-btn ${activeType === 'line' ? 'active' : ''}`}
            onClick={() => dispatch(setChartType('line'))}
          >
            Лінійний
          </button>
        </div>
      </div>

      <div className="chart-body">
        <ResponsiveContainer width="100%" height={290}>
          {activeType === 'line' ? (
            <LineChart
              data={distributionData}
              margin={{ top: 12, right: 20, left: 0, bottom: 8 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="label" stroke={axisColor} />
              <YAxis allowDecimals={false} stroke={axisColor} />
              <Tooltip
                contentStyle={{
                  backgroundColor: isDark ? '#1e293b' : '#ffffff',
                  borderColor: gridColor,
                  color: isDark ? '#f8fafc' : '#0f172a',
                }}
              />
              <Line
                type="monotone"
                dataKey="count"
                name="Кількість подій"
                stroke={primaryColor}
                strokeWidth={3}
                dot={{ r: 5, fill: primaryColor }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          ) : (
            <BarChart
              data={distributionData}
              margin={{ top: 12, right: 20, left: 0, bottom: 8 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="label" stroke={axisColor} />
              <YAxis allowDecimals={false} stroke={axisColor} />
              <Tooltip
                contentStyle={{
                  backgroundColor: isDark ? '#1e293b' : '#ffffff',
                  borderColor: gridColor,
                  color: isDark ? '#f8fafc' : '#0f172a',
                }}
              />
              <Bar
                dataKey="count"
                name="Кількість подій"
                fill={primaryColor}
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
}