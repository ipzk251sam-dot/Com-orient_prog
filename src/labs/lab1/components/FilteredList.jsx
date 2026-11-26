import React, { useState } from 'react';
import { mockEarthquakes, regions } from '../mockData';

export default function FilteredList() {
  const [selectedRegion, setSelectedRegion] = useState('All');

  const filteredData = selectedRegion === 'All' 
    ? mockEarthquakes 
    : mockEarthquakes.filter(eq => eq.place === selectedRegion);

  return (
    <div className="widget">
      <h4>Останні землетруси</h4>
      
      <select 
        value={selectedRegion} 
        onChange={(e) => setSelectedRegion(e.target.value)}
      >
        {regions.map(region => (
          <option key={region} value={region}>{region}</option>
        ))}
      </select>

      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {filteredData.map(event => (
          <li key={event.id} style={{ padding: '8px 0', borderBottom: '1px solid #eee' }}>
            <strong>{event.mag}</strong> магнітуда — {event.place} <em>({event.time})</em>
          </li>
        ))}
      </ul>
      
      {filteredData.length === 0 && <p>Немає подій у цьому регіоні.</p>}
    </div>
  );
}