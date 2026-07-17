import { Link } from 'react-router-dom';
import { contactEmail, contactPhone, heroData } from '../data/portfolioData';

const footerLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/work', label: 'Work' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-col footer-about">
          <span className="footer-brand">Oliver Simiyu</span>
          <p>Full stack software engineer and DevOps engineer building reliable web applications and cloud infrastructure.</p>
        </div>
        <div className="footer-col">
          <span className="footer-heading">Navigate</span>
          <nav className="footer-nav">
            {footerLinks.map((link) => (
              <Link key={link.to} to={link.to}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="footer-col">
          <span className="footer-heading">Get in touch</span>
          <a className="footer-contact-link" href={`mailto:${contactEmail}`}>
            {contactEmail}
          </a>
          <a className="footer-contact-link" href={`tel:${contactPhone}`}>
            {contactPhone}
          </a>
          <span className="footer-meta">{heroData.location}</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span className="footer-meta">&copy; {year} Oliver Simiyu. All rights reserved.</span>
        <span className="footer-meta">Designed and built by Oliver.</span>
      </div>
    </footer>
  );
}
