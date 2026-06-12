import { useEffect, useState } from 'react';
import Breadcrumb from '../components/Breadcrumb.jsx';
import { buildBreadcrumb } from '../utils/breadcrumbHistory.js';
import Logo from '../components/Logo.jsx';

function Contacto() {
  const [breadcrumbItems, setBreadcrumbItems] = useState([]);

  useEffect(() => {
    document.title = 'Contacto | SONMEX Inmobiliaria';
    setBreadcrumbItems(buildBreadcrumb('/contacto'));
  }, []);

  return (
    <div>
      <header className="site-header">
        <div className="header-inner container">
          <a href="/" className="logo" aria-label="SONMEX Inmobiliaria">
            <Logo height={42} />
          </a>
          <nav className="main-nav" aria-label="Principal">
            <a href="/#propiedades" className="nav-link">Propiedades</a>
            <a href="/vender" className="nav-link" target="_blank" rel="noopener noreferrer">Vender</a>
            <a href="/servicios" className="nav-link" target="_blank" rel="noopener noreferrer">Servicios</a>
            <a href="/contacto" className="nav-link">Contacto</a>
          </nav>
          <div className="header-actions" />
        </div>
      </header>

      <Breadcrumb items={breadcrumbItems} />

      <section className="info-section">
        <div className="container">
          <p className="section-label">Estamos para ayudarte</p>
          <h1 className="section-title section-title--large">Contacto</h1>
          <p>Comunícate con nosotros por WhatsApp o correo electrónico.</p>

          <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '360px' }}>
            <a href="https://wa.me/526531234567" className="btn btn-primary btn-lg" target="_blank" rel="noopener noreferrer">WhatsApp: 653 123 4567</a>
            <a href="mailto:contacto@sonmex.mx" className="btn btn-outline btn-lg">contacto@sonmex.mx</a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container">
          <p className="footer-copy">© 2026 SONMEX Inmobiliaria.</p>
        </div>
      </footer>
    </div>
  );
}

export default Contacto;
