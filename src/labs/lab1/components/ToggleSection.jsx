import React from 'react';

export default function ToggleSection({ isDarkMode, onToggle }) {
  return (
    <div className="widget">
      <h4>Тематична секція</h4>
      <p>Поточний режим: {isDarkMode ? 'Темний 🌙' : 'Світлий ☀️'}</p>
      <button onClick={onToggle}>Перемкнути тему</button>
    </div>
  );
}