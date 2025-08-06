import React, { useState } from 'react';
// Ajusta estas rutas según dónde coloques tus imágenes
import profileImage from '../assets/profile.jpg';
import costaRicaFlag from '../assets/flags/cr.png';
// Importa tu imagen de fondo para la sección sombreada
import heroBg from '../assets/collage.jpg';
// Asegúrate de instalar react-icons: npm install react-icons
import { FaEnvelope, FaPhone, FaGithub, FaLinkedin, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

// Nuevo carrusel para Educación & Certificaciones mostrando 3 cards con flechas
function EducationCarousel({ items }) {
  const [current, setCurrent] = useState(0);
  const length = items.length;
  const next = () => setCurrent((current + 1) % length);
  const prev = () => setCurrent((current - 1 + length) % length);

  return (
    <div style={{ maxWidth: '1000px', margin: '40px auto' }}>
      <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
        {[0, 1, 2].map(i => {
          const idx = (current + i) % length;
          return (
            <div
              key={idx}
              style={{
                flex: '0 0 30%',
                background: '#fff',
                border: '1px solid #ddd',
                borderRadius: '8px',
                padding: '20px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                textAlign: 'center',
                minHeight: '80px',
              }}
            >
              {items[idx]}
            </div>
          );
        })}
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '20px' }}>
        <button
          onClick={prev}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#007bff' }}
        >
          <FaChevronLeft size={24} />
        </button>
        <button
          onClick={next}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#007bff' }}
        >
          <FaChevronRight size={24} />
        </button>
      </div>
    </div>
  );
}

export default function Home() {
  const [lang, setLang] = useState('es');

  const texts = {
    es: {
      heroTitle: 'Berlín Enrique Cordero Brenes',
      heroSubtitle: 'Desarrollador Full-Stack & Ingeniero en Sistemas',
      aboutTitle: 'Sobre mí',
      aboutText:
        'Profesional en administración de tecnologías informáticas con experiencia en programación y soporte técnico. ' +
        'Me enfoco en estructuración, transformación e interpretación de datos, aplicando metodologías ágiles y buenas prácticas de programación para aportar valor en cada proyecto.',
      skillsTitle: 'Habilidades',
      skills: [
        'HTML', 'CSS', 'Bootstrap', 'Tailwind',
        'JavaScript', 'TypeScript', 'React', 'React Native',
        'Python', 'Django REST Framework', 'FastAPI',
        'SQL (Postgres, MySQL, Oracle)', 'MongoDB',
        'Java', 'PHP', 'C# (.NET)', 'Git & GitHub',
        'SCRUM', 'Cisco Networking'
      ],
      experienceTitle: 'Experiencia',
      experiences: [
        {
          title: 'Soporte Técnico & Desarrollador @ Rostipollos S.A (2021 - 2023)',
          items: [
            'Desarrollo Frontend con HTML, CSS, Bootstrap, Tailwind y JavaScript.',
            'Mantenimiento de bases de datos SQL, Oracle y PostgreSQL.',
            'Automatización y desarrollo en Python, Java y C#.',
            'Implementación de metodologías ágiles (SCRUM) y uso de GitHub.',
            'Soporte técnico de hardware, software y redes Cisco.'
          ]
        },
        {
          title: 'Asistente Administrativo @ Coopeservidores S.A (2019 - 2021)',
          items: [
            'Auxiliar en tareas administrativas y contables.',
            'Gestión de cobros y facturación electrónica.',
            'Atención al cliente y manejo de métricas de evaluación.'
          ]
        }
      ],
      projectsTitle: 'Proyectos Destacados',
      projects: [
        {
          title: 'Sistema de Facturación Electrónica (Mayo 2024 – Abril 2025)',
          description:
            'Desarrollo con Django (Python) y PostgreSQL, integración con API de Hacienda Costa Rica, frontend con HTML, CSS y Bootstrap, manejo de inventarios, facturación, reportes y pagos.'
        },
        {
          title: 'Página Web para Constructora GCI (Junio 2022 – Abril 2023)',
          description:
            'Web app responsiva con Java, PHP, JavaScript, HTML y CSS, funcionalidades de citas, compras, ventas y gestión de proyectos inmobiliarios.'
        }
      ],
      educationTitle: 'Educación & Certificaciones',
      education: [
        'Bachiller en Ingeniería en Sistemas de Computación – Universidad Fidelitas, San José, Costa Rica',
        'Certificado Básico de SCRUM',
        'CCNAv7: Redes, Switching, Routing & Wireless Essentials',
        'Introducción a IoT y Ciberseguridad (Cisco)',
        'Interfaz Gráfica'
      ],
      contactTitle: 'Contacto',
      email: 'enriquecorderob33@gmail.com',
      phone: '+506 6003 6587',
      github: 'github.com/Berlincordero',
      linkedin: 'linkedin.com/in/enrique-cordero-81a8b418b',
      footer: '© 2025 Berlín E. Cordero Brenes'
    },
    en: {
      heroTitle: 'Berlín Enrique Cordero Brenes',
      heroSubtitle: 'Full-Stack Developer & Systems Engineer',
      aboutTitle: 'About Me',
      aboutText:
        'IT professional with experience in programming and technical support. ' +
        'I focus on data structuring, transformation, and interpretation, applying agile methodologies and best coding practices to deliver project value.',
      skillsTitle: 'Skills',
      skills: [
        'HTML', 'CSS', 'Bootstrap', 'Tailwind',
        'JavaScript', 'TypeScript', 'React', 'React Native',
        'Python', 'Django REST Framework', 'FastAPI',
        'SQL (Postgres, MySQL, Oracle)', 'MongoDB',
        'Java', 'PHP', 'C# (.NET)', 'Git & GitHub',
        'SCRUM', 'Cisco Networking'
      ],
      experienceTitle: 'Experience',
      experiences: [
        {
          title: 'Technical Support & Developer @ Rostipollos S.A (2021 - 2023)',
          items: [
            'Frontend development with HTML, CSS, Bootstrap, Tailwind and JavaScript.',
            'Maintenance of SQL, Oracle and PostgreSQL databases.',
            'Automation and development in Python, Java and C#.',
            'Implementation of agile methodologies (SCRUM) and use of GitHub.',
            'Technical support for hardware, software and Cisco networks.'
          ]
        },
        {
          title: 'Administrative Assistant @ Coopeservidores S.A (2019 - 2021)',
          items: [
            'Assisted in administrative and accounting tasks.',
            'Management of collections and electronic invoicing.',
            'Customer service and performance metric handling.'
          ]
        }
      ],
      projectsTitle: 'Highlighted Projects',
      projects: [
        {
          title: 'Electronic Invoicing System (May 2024 – April 2025)',
          description:
            'Developed with Django (Python) and PostgreSQL, integrated with Costa Rica Treasury API, frontend with HTML, CSS and Bootstrap, inventory management, invoicing, reports and payments.'
        },
        {
          title: 'Website for GCI Construction (June 2022 – April 2023)',
          description:
            'Responsive web app with Java, PHP, JavaScript, HTML and CSS, features for appointments, purchases, sales and real estate project management.'
        }
      ],
      educationTitle: 'Education & Certifications',
      education: [
        'Bachelor in Computer Systems Engineering – Universidad Fidelitas, San José, Costa Rica',
        'Basic SCRUM Certification',
        'CCNAv7: Networking, Switching, Routing & Wireless Essentials',
        'Introduction to IoT and Cybersecurity (Cisco)',
        'Graphical Interfaces'
      ],
      contactTitle: 'Contact',
      email: 'enriquecorderob33@gmail.com',
      phone: '+506 6003 6587',
      github: 'github.com/Berlincordero',
      linkedin: 'linkedin.com/in/enrique-cordero-81a8b418b',
      footer: '© 2025 Berlín E. Cordero Brenes'
    }
  };

  const s = styles;
  const t = texts[lang];

  return (
    <div style={s.container}>
      {/* Botón de idioma arriba */}
      <div style={{ textAlign: 'right', padding: '10px 20px' }}>
        <button
          onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
          style={{ cursor: 'pointer', background: 'none', border: 'none', color: '#007bff', fontSize: '0.9rem' }}
        >
          {lang === 'es' ? 'English' : 'Español'}
        </button>
      </div>

      {/* Hero Section con imagen de fondo y filtro */}
      <section id="home" style={s.hero}>
        <img src={profileImage} alt="Foto de perfil" style={s.profileImage} />
        <h1 style={s.heroTitle}>{t.heroTitle}</h1>
        <p style={s.heroSubtitle}>{t.heroSubtitle}</p>
      </section>

      {/* About Section */}
      <section id="about" style={s.section}>
        <h2 style={s.sectionTitle}>{t.aboutTitle}</h2>
        <p>{t.aboutText}</p>
      </section>

      {/* Skills Section */}
      <section id="skills" style={s.section}>
        <h2 style={s.sectionTitle}>{t.skillsTitle}</h2>
        <ul style={s.skillList}>
          {t.skills.map(skill => (
            <li key={skill} style={s.skillItem}>{skill}</li>
          ))}
        </ul>
      </section>

      {/* Experience Section */}
      <section id="experience" style={s.section}>
        <h2 style={s.sectionTitle}>{t.experienceTitle}</h2>
        {t.experiences.map(exp => (
          <div key={exp.title} style={s.card}>
            <h3 style={s.cardTitle}>{exp.title}</h3>
            <ul>
              {exp.items.map(item => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </section>

      {/* Projects Section */}
      <section id="projects" style={s.section}>
        <h2 style={s.sectionTitle}>{t.projectsTitle}</h2>
        {t.projects.map(proj => (
          <div key={proj.title} style={s.card}>
            <h3 style={s.cardTitle}>{proj.title}</h3>
            <p>{proj.description}</p>
          </div>
        ))}
      </section>

      {/* Education Section con nuevo Carrusel */}
      <section id="education" style={s.section}>
        <h2 style={s.sectionTitle}>{t.educationTitle}</h2>
        <EducationCarousel items={t.education} />
      </section>

      {/* Contact Section */}
      <section id="contact" style={s.section}>
        <h2 style={s.sectionTitle}>{t.contactTitle}</h2>
        <ul style={s.contactList}>
          <li style={s.contactItem}>
            <FaEnvelope size={20} color="#007bff" />
            <a href={`mailto:${t.email}`} style={s.link}>{t.email}</a>
          </li>
          <li style={s.contactItem}>
            <FaPhone size={20} color="#007bff" />
            <img src={costaRicaFlag} alt="Costa Rica" style={s.flagImage} />
            <span>{t.phone}</span>
          </li>
          <li style={s.contactItem}>
            <FaGithub size={20} color="#007bff" />
            <a href={`https://${t.github}`} style={s.link} target="_blank" rel="noopener noreferrer">{t.github}</a>
          </li>
          <li style={s.contactItem}>
            <FaLinkedin size={20} color="#007bff" />
            <a href={`https://${t.linkedin}`} style={s.link} target="_blank" rel="noopener noreferrer">{t.linkedin}</a>
          </li>
        </ul>
      </section>

      {/* Footer */}
      <footer style={s.footer}>
        <p style={s.footerText}>{t.footer}</p>
        <button
          onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
          style={{
            cursor: 'pointer',
            background: 'none',
            border: 'none',
            color: '#007bff',
            fontSize: '0.9rem',
            marginTop: '10px',
          }}
        >{lang === 'es' ? 'English' : 'Español'}</button>
      </footer>
    </div>
  );
}

// Estilos agrupados para no repetir inline
const styles = {
  container: { fontFamily: 'Arial, sans-serif', color: '#333', margin: 0, padding: 0, lineHeight: 1.6 },
  hero: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '80vh',
    textAlign: 'center',
    padding: '0 20px',
    /* filtro oscuro + fondo */
    backgroundImage: `
      linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)),
      url(${heroBg})
    `,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    color: '#fff'
  },
  profileImage: { width: '150px', height: '150px', borderRadius: '50%', objectFit: 'cover', marginBottom: '20px', border: '4px solid #007bff' },
  heroTitle: {
    fontSize: '3rem',
    margin: '0',
    textShadow: '2px 2px 6px rgba(0,0,0,0.8)'
  },
  heroSubtitle: {
    fontSize: '1.5rem',
    margin: '10px 0 0',
    textShadow: '1px 1px 4px rgba(0,0,0,0.8)'
  },
  section: { padding: '60px 20px', maxWidth: '1000px', margin: '0 auto' },
  sectionTitle: { fontSize: '2rem', marginBottom: '20px', textAlign: 'center' },
  skillList: { display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center', padding: 0, listStyle: 'none' },
  skillItem: { border: '1px solid #ddd', borderRadius: '4px', padding: '8px 12px', fontSize: '0.9rem' },
  card: { border: '1px solid #ddd', borderRadius: '6px', padding: '20px', marginBottom: '20px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' },
  cardTitle: { fontSize: '1.25rem', marginBottom: '10px' },
  contactList: { listStyle: 'none', padding: 0, textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '400px', margin: '0 auto' },
  contactItem: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '1rem' },
  flagImage: { width: '24px', height: '24px', objectFit: 'cover', margin: '0 4px', verticalAlign: 'middle' },
  link: { color: '#007bff', textDecoration: 'none' },
  footer: { backgroundColor: '#f8f9fa', textAlign: 'center', padding: '20px', marginTop: '40px' },
  footerText: { margin: 0, fontSize: '0.85rem', color: '#666' }
};
