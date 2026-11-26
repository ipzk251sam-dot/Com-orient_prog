import React from 'react';
import Card from '../molecules/Card';
import './organisms.css';

export default function DataTable({
  columns = [],
  rows = [],
  rowKey,
  onRowClick,
}) {
  return (
    <Card padding="sm">
      <div className="ds-table-scroll">
        <table className="ds-table">
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col.key}>{col.header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const id = typeof rowKey === 'function' ? rowKey(row) : row[rowKey];
              return (
                <tr
                  key={id}
                  className={onRowClick ? 'ds-table__row--clickable' : ''}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                >
                  {columns.map((col) => (
                    <td key={col.key}>
                      {typeof col.render === 'function' ? col.render(row) : row[col.key]}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}