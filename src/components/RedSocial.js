import React from "react";
import { Link } from "react-router-dom";
import proj1Banner from "../assets/projects/agro-social.png";

export default function RedSocial() {
  return (
    <div style={{ padding: 40, maxWidth: 900, margin: "0 auto", fontFamily: "Arial" }}>
      <img
        src={proj1Banner}
        alt="Red Social Agropecuaria"
        style={{ width: "100%", maxHeight: 350, objectFit: "cover", borderRadius: 12, marginBottom: 20 }}
      />
      <h1>Red Social Agropecuaria</h1>
      <p>
        Aplicación móvil desarrollada en React Native, con backend en Django REST Framework y base de datos PostgreSQL.
        Tiene como objetivo conectar personas del sector agropecuario, fomentando el crecimiento profesional, intercambio de información, compra y venta de productos, y centralización de recursos del área agro.
      </p>

      <h2>Módulos principales:</h2>
      <ul>
        <li>Publicaciones y contenido multimedia</li>
        <li>Mensajes privados</li>
        <li>Directorio de productores y empresas</li>
        <li>Eventos y calendario</li>
        <li>Estadísticas y reportes</li>
      </ul>

      <h2>Tecnologías:</h2>
      <p>React Native, Django REST Framework, PostgreSQL, JWT Auth, Expo</p>

      <div style={{ marginTop: 30, display: "flex", gap: 12 }}>
        <Link to="/" style={{
          padding: '10px 16px',
          borderRadius: 8,
          border: '1px solid #ccc',
          textDecoration: 'none',
          background: '#f2f2f2',
          color: '#333',
          fontWeight: 600
        }}>
          ← Volver al inicio
        </Link>
        <a href="#" target="_blank" rel="noreferrer" style={{
          padding: '10px 16px',
          borderRadius: 8,
          background: '#007bff',
          color: '#fff',
          textDecoration: 'none',
          fontWeight: 600
        }}>
          Ver repositorio
        </a>
      </div>
    </div>
  );
}
