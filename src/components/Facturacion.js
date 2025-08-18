import React from "react";
import { Link } from "react-router-dom";
import factura1 from "../assets/videos/factura.mp4";
import factura2 from "../assets/videos/factura.mp4";
import factura3 from "../assets/videos/factura.mp4";

export default function Facturacion() {
  const blocks = [
    {
      src: factura1,
      title: "Inicio de sesión y autentificacion",
      text: "El sistema cuenta con un inicio de sesión seguro y un panel principal que muestra el resumen de ventas, inventario, y los últimos documentos enviados a Hacienda."
    },
    {
      src: factura2,
      title: "Facturación electrónica",
      text: "Genera comprobantes electrónicos (facturas, notas de crédito/débito), los firma digitalmente y los envía automáticamente a la API de Hacienda."
    },
    {
      src: factura3,
      title: "Reportes y pagos",
      text: "Visualización de reportes por día, mes o cliente. Incluye módulo de pagos pendientes, histórico de documentos y cuentas por cobrar."
    }
  ];

  return (
    <div style={styles.page}>
      {/* Hero Header */}
      <div style={styles.hero}>
        <h1 style={styles.title}>Sistema de Facturación <span style={{ color: "#ff9307ff" }}>FKYB SOFTWARE</span></h1>
        <p style={styles.subtitle}>Solución completa de facturación electrónica conectada con Hacienda de Costa Rica</p>
      </div>

      {/* Bloques informativos */}
      {blocks.map((block, index) => (
        <div
          key={index}
          style={{
            ...styles.block,
            flexDirection: index % 2 === 0 ? "row" : "row-reverse"
          }}
        >
          <video src={block.src} controls style={styles.video} />
          <div style={styles.textBox}>
            <h2 style={styles.blockTitle}>{block.title}</h2>
            <p style={styles.blockText}>{block.text}</p>
          </div>
        </div>
      ))}

      {/* Botón de regreso */}
      <div style={{ textAlign: "center", marginTop: 60 }}>
        <Link to="/" style={styles.backButton}>← Volver al inicio</Link>
      </div>
    </div>
  );
}

// 🎨 Estilos
const styles = {
  page: {
    fontFamily: "Arial, sans-serif",
    padding: "0 20px 60px",
    background: "#f9f9fb"
  },
  hero: {
    padding: "80px 20px 60px",
    textAlign: "center",
    background: "linear-gradient(135deg, #007bff 20%, #0056b3 80%)",
    color: "#fff",
    borderBottomLeftRadius: "60px",
    borderBottomRightRadius: "60px",
    boxShadow: "0 10px 20px rgba(0,0,0,0.2)"
  },
  title: {
    fontSize: "clamp(2.5rem, 6vw, 3.5rem)",
    fontWeight: "800",
    marginBottom: "10px",
    textShadow: "1px 1px 4px rgba(0,0,0,0.3)"
  },
  subtitle: {
    fontSize: "1.25rem",
    opacity: 0.9
  },
  block: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "40px",
    padding: "60px 0",
    flexWrap: "wrap"
  },
  video: {
    flex: "1 1 450px",
    maxWidth: "500px",
    borderRadius: "14px",
    boxShadow: "0 6px 20px rgba(0,0,0,0.15)"
  },
  textBox: {
    flex: "1 1 400px",
    backgroundColor: "#ffffff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
    transition: "transform 0.3s ease"
  },
  blockTitle: {
    fontSize: "1.7rem",
    marginBottom: "14px",
    color: "#0b5ed7"
  },
  blockText: {
    fontSize: "1.1rem",
    lineHeight: "1.6",
    color: "#333"
  },
  backButton: {
    padding: "14px 30px",
    backgroundColor: "#0b5ed7",
    color: "#fff",
    textDecoration: "none",
    borderRadius: "8px",
    fontWeight: "bold",
    fontSize: "1rem",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
    transition: "all 0.3s ease"
  }
};
