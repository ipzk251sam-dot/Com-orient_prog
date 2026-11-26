import React, { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="widget">
      <h4>Лічильник попереджень</h4>
      <p style={{ fontSize: '20px' }}>Поточне значення: <strong>{count}</strong></p>
      
      <div style={{ display: 'flex', gap: '10px' }}>
        <button onClick={() => setCount(count - 1)}>− Менше</button>
        <button onClick={() => setCount(0)}>Скинути</button>
        <button onClick={() => setCount(count + 1)}>+ Більше</button>
      </div>
    </div>
  );
}