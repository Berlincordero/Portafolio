import { Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import Facturacion from './components/Facturacion'; // debe existir

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/proyectos/facturacion" element={<Facturacion />} />
    </Routes>
  );
}

export default App;
