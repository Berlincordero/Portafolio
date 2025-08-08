import React, { useEffect, useState } from 'react';
import profileImage from '../assets/profile.jpg';
import costaRicaFlag from '../assets/flags/cr.png';
import heroBg from '../assets/collage.jpg';
import proj1Banner from '../assets/projects/agro-social.png';
import proj2Banner from '../assets/projects/e-invoicing.png';
import { FaEnvelope, FaPhone, FaGithub, FaLinkedin, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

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
            <div key={idx} style={{ flex: '0 0 30%', background: '#fff', border: '1px solid #ddd', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', textAlign: 'center', minHeight: '80px' }}>
              {items[idx]}
            </div>
          );
        })}
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '20px' }}>
        <button onClick={prev} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#007bff' }}>
          <FaChevronLeft size={24} />
        </button>
        <button onClick={next} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#007bff' }}>
          <FaChevronRight size={24} />
        </button>
      </div>
    </div>
  );
}

/** Card reutilizable con portada + badges + CTAs */
function ProjectCard({
  title,
  description,
  lang = 'es',
  showBadges = false,
  badges = null,          // 👈 permite personalizar badges
  chips = [],
  links = {},
  image,
  tallBanner = false
}) {
  const defaultChips = ['React Native', 'Django REST', 'PostgreSQL'];
  const mergedChips = chips.length ? chips : defaultChips;

  const defaultBadges = lang === 'es'
    ? ['Destacado', 'En desarrollo']
    : ['Featured', 'In development'];

  const toRenderBadges = showBadges ? (badges?.length ? badges : defaultBadges) : [];

  return (
    <div style={styles.featuredCard}>
      {/* Portada */}
      {image && (
        <div style={styles.bannerWrap}>
          <img
            src={image}
            alt={title}
            style={{
              ...styles.bannerImage,
              height: tallBanner ? '300px' : '220px'
            }}
          />
        </div>
      )}

      {/* Badges */}
      {toRenderBadges.length > 0 && (
        <div style={styles.badgeRow}>
          <span style={styles.badge}>{toRenderBadges[0]}</span>
          {toRenderBadges[1] && <span style={styles.badgeAlt}>{toRenderBadges[1]}</span>}
        </div>
      )}

      {/* Contenido */}
      <h3 style={styles.featuredTitle}>{title}</h3>
      <p style={styles.featuredDesc}>{description}</p>

      <div style={styles.chips}>
        {mergedChips.map(chip => (
          <span key={chip} style={styles.chip}>{chip}</span>
        ))}
      </div>

      {(links.demo || links.source) && (
        <div style={styles.ctaRow}>
          {links.demo && (
            <a href={links.demo} style={styles.ctaPrimary} target="_blank" rel="noreferrer">
              {lang === 'es' ? 'Ver demo' : 'View demo'}
            </a>
          )}
          {links.source && (
            <a href={links.source} style={styles.ctaSecondary} target="_blank" rel="noreferrer">
              {lang === 'es' ? 'Código' : 'Source'}
            </a>
          )}
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const [lang, setLang] = useState('es');
  const [isWide, setIsWide] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth >= 992;
  });

  useEffect(() => {
    const onResize = () => setIsWide(window.innerWidth >= 992);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const texts = {
    es: {
      heroTitle: 'Berlín Enrique Cordero Brenes',
      heroSubtitle: 'Desarrollador Full-Stack & Ingeniero en Sistemas',
      aboutTitle: 'Sobre mí',
      aboutText: 'Profesional en administración de tecnologías informáticas con experiencia en programación y soporte técnico. Me enfoco en estructuración, transformación e interpretación de datos, aplicando metodologías ágiles y buenas prácticas de programación para aportar valor en cada proyecto.',
      skillsTitle: 'Habilidades',
      skills: ['HTML', 'CSS', 'Bootstrap', 'Tailwind', 'JavaScript', 'TypeScript', 'React', 'React Native', 'Python', 'Django REST Framework', 'FastAPI', 'SQL (Postgres, MySQL, Oracle)', 'MongoDB', 'Java', 'PHP', 'C# (.NET)', 'Git & GitHub', 'SCRUM', 'Cisco Networking'],
      experienceTitle: 'Experiencia',
      experiences: [
        {
          title: 'Soporte Técnico & Desarrollador @ Rostipollos S.A (2021 - 2023)',
          items: ['Desarrollo Frontend con HTML, CSS, Bootstrap, Tailwind y JavaScript.', 'Mantenimiento de bases de datos SQL, Oracle y PostgreSQL.', 'Automatización y desarrollo en Python, Java y C#.', 'Implementación de metodologías ágiles (SCRUM) y uso de GitHub.', 'Soporte técnico de hardware, software y redes Cisco.']
        },
        {
          title: 'Asistente Administrativo @ Coopeservidores S.A (2019 - 2021)',
          items: ['Auxiliar en tareas administrativas y contables.', 'Gestión de cobros y facturación electrónica.', 'Atención al cliente y manejo de métricas de evaluación.']
        }
      ],
      projectsTitle: 'Proyectos Destacados',
      projects: [
        {
          title: 'Red Social Agropecuaria (En desarrollo)',
          description: 'Aplicación móvil en React Native con backend en Django REST Framework y base de datos PostgreSQL. Red social enfocada en el sector agropecuario para impulsar la adopción tecnológica, crear canales exclusivos de crecimiento profesional, comunicación directa y centralización de contenido del área agro.',
          chips: ['React Native', 'Django REST', 'PostgreSQL', 'Red Social', 'Agro'],
          links: { demo: '#', source: '#' },
          image: proj1Banner,
          fullWidth: true,
          tallBanner: true,
          showBadges: true,
          badges: ['Destacado', 'En desarrollo']
        },
        {
          title: 'Sistema de Facturación Electrónica (Desarrollo finalizado)',
          description: 'Desarrollado con Django (Python) y PostgreSQL, integrado con API de Hacienda Costa Rica, frontend con HTML, CSS y Bootstrap; inventarios, facturación, reportes y pagos.',
          chips: ['Django', 'PostgreSQL', 'Bootstrap', 'HaciendaCR'],
          links: { demo: '#', source: '#' },         // 👈 ahora también tiene demo
          image: proj2Banner,
          fullWidth: true,                           // 👈 mismo ancho que el destacado
          tallBanner: true,                          // 👈 misma altura de banner
          showBadges: true,                          // 👈 muestra badges
          badges: ['Destacado', 'Desarrollado']      // 👈 “Destacado” + “Desarrollado”
        }
      ],
      educationTitle: 'Educación & Certificaciones',
      education: ['Bachiller en Ingeniería en Sistemas de Computación – Universidad Fidelitas, San José, Costa Rica', 'Certificado Básico de SCRUM', 'CCNAv7: Redes, Switching, Routing & Wireless Essentials', 'Introducción a IoT y Ciberseguridad (Cisco)', 'Interfaz Gráfica'],
      contactTitle: 'Contacto',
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
      {/* Botón de idioma */}
      <div style={{ textAlign: 'right', padding: '10px 20px' }}>
        <button
          onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
          style={{ cursor: 'pointer', background: 'none', border: 'none', color: '#007bff', fontSize: '0.9rem' }}
        >
          {lang === 'es' ? 'English' : 'Español'}
        </button>
      </div>

      {/* Hero */}
      <section id="home" style={s.hero}>
        <img src={profileImage} alt="Foto de perfil" style={s.profileImage} />
        <h1 style={s.heroTitle}>{t.heroTitle}</h1>
        <p style={s.heroSubtitle}>{t.heroSubtitle}</p>
      </section>

      {/* About */}
      <section id="about" style={s.section}>
        <h2 style={s.sectionTitle}>{t.aboutTitle}</h2>
        <p>{t.aboutText}</p>
      </section>

      {/* Skills */}
      <section id="skills" style={s.section}>
        <h2 style={s.sectionTitle}>{t.skillsTitle}</h2>
        <ul style={s.skillList}>
          {t.skills.map(skill => (
            <li key={skill} style={s.skillItem}>{skill}</li>
          ))}
        </ul>
      </section>

      {/* Experience */}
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

      {/* Projects */}
      <section id="projects" style={s.section}>
        <h2 style={s.sectionTitle}>{t.projectsTitle}</h2>

        <div style={isWide ? s.projectsGridWide : s.projectsGrid}>
          {t.projects.map((proj) => (
            <div
              key={proj.title}
              style={proj.fullWidth && isWide ? s.gridItemFull : undefined}
            >
              <ProjectCard
                title={proj.title}
                description={proj.description}
                lang={lang}
                showBadges={!!proj.showBadges}
                badges={proj.badges}
                chips={proj.chips}
                links={proj.links}
                image={proj.image}
                tallBanner={!!proj.tallBanner}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section id="education" style={s.section}>
        <h2 style={s.sectionTitle}>{t.educationTitle}</h2>
        <EducationCarousel items={t.education} />
      </section>

      {/* Contacto */}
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
      </footer>
    </div>
  );
}

// Estilos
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
    backgroundImage: `
      linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)),
      url(${heroBg})
    `,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    color: '#fff'
  },
  profileImage: { width: '150px', height: '150px', borderRadius: '50%', objectFit: 'cover', marginBottom: '20px', border: '4px solid #007bff' },
  heroTitle: { fontSize: '3rem', margin: '0', textShadow: '2px 2px 6px rgba(0,0,0,0.8)' },
  heroSubtitle: { fontSize: '1.5rem', margin: '10px 0 0', textShadow: '1px 1px 4px rgba(0,0,0,0.8)' },

  section: { padding: '60px 20px', maxWidth: '1100px', margin: '0 auto' },
  sectionTitle: { fontSize: '2rem', marginBottom: '20px', textAlign: 'center' },

  // Grid
  projectsGrid: { display: 'grid', gridTemplateColumns: '1fr', gap: '22px' },
  projectsGridWide: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' },
  gridItemFull: { gridColumn: '1 / -1' },

  // Card base (mismo look para todos)
  featuredCard: {
    border: '1px solid #cfe2ff',
    background: 'linear-gradient(180deg, rgba(0,123,255,0.06) 0%, rgba(0,123,255,0.03) 100%)',
    borderRadius: '12px',
    padding: '18px 18px 22px',
    boxShadow: '0 6px 18px rgba(0,0,0,0.08)'
  },
  // Banner
  bannerWrap: {
    width: '100%',
    borderRadius: '12px',
    overflow: 'hidden',
    marginBottom: '14px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.08)'
  },
  bannerImage: {
    display: 'block',
    width: '100%',
    objectFit: 'cover'
  },
  // Badges
  badgeRow: { display: 'flex', gap: '10px', marginBottom: '10px' },
  badge: { display: 'inline-block', fontSize: '0.75rem', padding: '4px 8px', borderRadius: '999px', background: '#007bff', color: '#fff' },
  badgeAlt: { display: 'inline-block', fontSize: '0.75rem', padding: '4px 8px', borderRadius: '999px', background: '#e9f2ff', color: '#0b5ed7', border: '1px solid #cfe2ff' },
  // Texto
  featuredTitle: { fontSize: '1.5rem', margin: '6px 0 10px' },
  featuredDesc: { fontSize: '1rem', marginBottom: '14px' },
  // Chips
  chips: { display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' },
  chip: { border: '1px solid #cfe2ff', background: '#f5f9ff', padding: '6px 10px', borderRadius: '999px', fontSize: '0.85rem' },
  // CTAs
  ctaRow: { display: 'flex', gap: '12px', flexWrap: 'wrap' },
  ctaPrimary: { display: 'inline-block', textDecoration: 'none', padding: '10px 14px', borderRadius: '8px', background: '#007bff', color: '#fff', fontWeight: 600 },
  ctaSecondary: { display: 'inline-block', textDecoration: 'none', padding: '10px 14px', borderRadius: '8px', border: '1px solid #cfe2ff', color: '#0b5ed7', fontWeight: 600, background: '#fff' },

  // Otros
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
