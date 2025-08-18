import React from "react";
import { Link } from "react-router-dom";

export default function Facturacion() {
  return (
    <div style={{ padding: 40, maxWidth: 800, margin: "0 auto", fontFamily: "Arial" }}>
      <h1>Sistema de Facturación FKYB SOFTWARE</h1>
      <p>Esta es una página de detalle para el proyecto de facturación.</p>
      <p>Aquí podrías explicar módulos, tecnología usada, procesos, capturas, etc.</p>
      
      <Link to="/" style={{ marginTop: 20, display: 'inline-block', color: "#007bff" }}>
        ← Volver al inicio
      </Link>
    </div>
  );
}
