import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import './Footer.scss';

const CURRENT_YEAR = new Date().getFullYear();

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Skills', to: '/skills' },
  { label: 'Projects', to: '/projects' },
  { label: 'Resume', to: '/resume' },
  { label: 'Contact', to: '/contact' },
];

/**
 * Glassmorphic site footer with quick navigation and social links.
 */
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div className="footer__brand">
            <h3 className="name-display">
              Hemant <span className="gradient-text">Bhargav</span>
            </h3>
            <p>{PROFILE.bioShort}</p>
          </div>

          <nav className="footer__links" aria-label="Footer Navigation">
            {QUICK_LINKS.map((link) => (
              <Link key={link.to} to={link.to}>
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="footer__socials">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="footer__social-btn"
              aria-label="GitHub"
            >
              <GithubIcon size={18} />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="footer__social-btn"
              aria-label="LinkedIn"
            >
              <LinkedinIcon size={18} />
            </a>
            <a
              href={`mailto:${PROFILE.contactFormEmail || PROFILE.email}`}
              className="footer__social-btn"
              aria-label={`Email ${PROFILE.contactFormEmail || PROFILE.email}`}
              title={`Email ${PROFILE.contactFormEmail || PROFILE.email}`}
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        <p className="footer__bottom">
          © {CURRENT_YEAR} Hemant Bhargav. Built with React, Vite, SCSS &amp;
          Framer Motion.
        </p>
      </div>
    </footer>
  );
}
