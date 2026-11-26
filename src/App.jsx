import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import './App.css';

import Lab1 from './labs/lab1';
import Lab2 from './labs/lab2';
import Lab3 from './labs/lab3';
import Lab4 from './labs/lab4';
import Lab5 from './labs/lab5';
import Lab6 from './labs/lab6';

function App() {
  return (
    <Router>
      <div className="app-layout">
        <nav className="sidebar">
          <h2>USGS Dashboard</h2>
          <div className="nav-links">
            <NavLink to="/">Головна</NavLink>
            <NavLink to="/lab1">Лаб. 1: Основи</NavLink>
            <NavLink to="/lab2">Лаб. 2: API та Таблиця</NavLink>
            <NavLink to="/lab3">Лаб. 3: Форми та Хуки</NavLink>
            <NavLink to="/lab4">Лаб. 4: Роутер та Context</NavLink>
            <NavLink to="/lab5">Лаб. 5: Redux та Графіки</NavLink>
            <NavLink to="/lab6">Лаб. 6: Дизайн-система</NavLink>
          </div>
        </nav>

        <main className="lab-content">
          <Routes>
            <Route path="/" element={<h1>Оберіть лабораторну зі списку зліва</h1>} />
            <Route path="/lab1/*" element={<Lab1 />} />
            <Route path="/lab2/*" element={<Lab2 />} />
            <Route path="/lab3/*" element={<Lab3 />} />
            <Route path="/lab4/*" element={<Lab4 />} />
            <Route path="/lab5/*" element={<Lab5 />} />
            <Route path="/lab6/*" element={<Lab6 />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;