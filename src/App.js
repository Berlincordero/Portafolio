import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import Facturacion from './components/Facturacion';
import RedSocial from './components/RedSocial'; // 👈 NUEVA

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/proyectos/facturacion" element={<Facturacion />} />
      <Route path="/proyectos/red-social" element={<RedSocial />} /> {/* 👈 NUEVA */}
    </Routes>
  );
}

export default App;
