import { useRef } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Cpu,
  ExternalLink,
  FileText,
  FolderGit2,
  Mail,
  QrCode,
  Sparkles,
  TrendingUp,
  User,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { GithubIcon, LinkedinIcon } from '../components/common/BrandIcons';
import ProfileAvatar from '../components/common/ProfileAvatar';
import TiltCard from '../components/common/TiltCard';
import {
  HERO_STATS,
  PROFILE,
  STUDENT_PERFORMANCE_ANALYZER,
} from '../data/portfolioData';
import './HomePage.scss';

const MINI_CHART_BARS = [
  { label: 'W1', height: '48%' },
  { label: 'W2', height: '64%' },
  { label: 'W3', height: '58%' },
  { label: 'W4', height: '82%' },
  { label: 'W5', height: '94%' },
];

const EXPLORE_CARDS = [
  {
    title: 'About Me',
    desc: 'Learn about my MCA AI & Data Science journey, approach, and engineering mindset.',
    to: '/about',
    icon: User,
    cta: 'Read Story',
  },
  {
    title: 'Technical Skills',
    desc: 'Explore my stack across machine learning, analytics, React, SCSS, and motion UI.',
    to: '/skills',
    icon: Cpu,
    cta: 'View Stack',
  },
  {
    title: 'Get in Touch',
    desc: 'Looking for an AI/Data Science or frontend collaborator? Send a quick message.',
    to: '/contact',
    icon: Mail,
    cta: 'Contact Me',
  },
];

function KineticName({ text }) {
  return (
    <span className="kinetic-name name-display" aria-label={text}>
      {text.split('').map((char, index) =>
        char === ' ' ? (
          <span key={`space-${index}`} className="kinetic-space" aria-hidden="true" />
        ) : (
          <span key={`${char}-${index}`} className="kinetic-char" aria-hidden="true">
            {char}
          </span>
        )
      )}
    </span>
  );
}

function MagneticLink({ to, className, children }) {
  const linkRef = useRef(null);

  const handleMove = (e) => {
    if (!linkRef.current || window.matchMedia('(pointer: coarse)').matches) {
      return;
    }
    const rect = linkRef.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    linkRef.current.style.transform = `translate(${(dx * 0.18).toFixed(1)}px, ${(dy * 0.22).toFixed(1)}px)`;
  };

  const handleLeave = () => {
    if (linkRef.current) {
      linkRef.current.style.transform = 'translate(0px, 0px)';
    }
  };

  return (
    <Link
      ref={linkRef}
      to={to}
      className={`magnetic-btn ${className}`.trim()}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {children}
    </Link>
  );
}

/**
 * Landing page with Beyond-the-Game 3D Holographic Hero showcase, kinetic name,
 * magnetic buttons, key metrics, and Student Performance Analyzer spotlight.
 */
export default function HomePage() {
  const tiltReadoutRef = useRef(null);

  const handleHeroTilt = ({ rx, ry }) => {
    if (!tiltReadoutRef.current) return;
    tiltReadoutRef.current.textContent =
      rx === 0 && ry === 0 ? '3D HOLO' : `${rx.toFixed(1)}° / ${ry.toFixed(1)}°`;
  };
  return (
    <div className="page-section home-page">
      <div className="container">
        {/* Hero Section */}
        <section className="hero">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="hero__badge">
              <span className="hero__pulse" aria-hidden="true" />
              <span>{PROFILE.availability}</span>
            </div>

            <h1 className="hero__title">
              Hi, I&apos;m <KineticName text={PROFILE.name} />.
              <br />
              Building <span className="gradient-text">AI-Driven</span> Web
              Experiences.
            </h1>

            <p className="hero__subtitle">
              {PROFILE.headline} Pursuing <strong>{PROFILE.degreeLabel}</strong>{' '}
              with a focus on predictive analytics, clean data visualization,
              and interactive frontend interfaces.
            </p>

            <div className="hero__actions">
              <MagneticLink to="/projects" className="btn btn--primary">
                <FolderGit2 size={18} />
                Explore Projects
              </MagneticLink>
              <MagneticLink to="/resume" className="btn btn--glass">
                <FileText size={18} />
                View Resume
              </MagneticLink>
            </div>

            <div className="hero__socials">
              <span>Connect:</span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="hero__social-link"
                aria-label="Hemant Bhargav GitHub"
              >
                <GithubIcon size={17} />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hero__social-link"
                aria-label="Hemant Bhargav LinkedIn"
              >
                <LinkedinIcon size={17} />
              </a>
              <Link
                to="/contact"
                className="hero__social-link"
                aria-label="Contact Page"
              >
                <Mail size={17} />
              </Link>
            </div>
          </motion.div>

          {/* Interactive 3D Hero Card Stack */}
          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="hero-visual__float-chip hero-visual__float-chip--top">
              <TrendingUp size={15} />
              <span>AI &amp; Data Insights</span>
            </div>

            <TiltCard
              className="hero-visual__card"
              maxTilt={11}
              holographic
              onTiltChange={handleHeroTilt}
            >
              <div className="hero-visual__top hero-visual__layer-mid">
                <div className="hero-visual__identity">
                  <ProfileAvatar size="md" />
                  <div>
                    <div className="hero-visual__name name-display">
                      {PROFILE.name}
                    </div>
                    <div className="hero-visual__degree">{PROFILE.role}</div>
                  </div>
                </div>
                <span className="tag-pill hero-visual__tilt-readout">
                  <Sparkles size={12} />
                  <span ref={tiltReadoutRef}>3D HOLO</span>
                </span>
              </div>

              <div className="hero-visual__widget hero-visual__layer-high">
                <div className="hero-visual__widget-header">
                  <strong>Student Performance Trend</strong>
                  <span className="gradient-text">SPA Preview</span>
                </div>

                <div className="hero-visual__bars" aria-hidden="true">
                  {MINI_CHART_BARS.map((bar, idx) => (
                    <motion.div
                      key={bar.label}
                      className="hero-visual__bar"
                      initial={{ height: 0 }}
                      animate={{ height: bar.height }}
                      transition={{
                        duration: 0.65,
                        delay: 0.25 + idx * 0.08,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    />
                  ))}
                </div>

                <div className="hero-visual__bar-labels" aria-hidden="true">
                  {MINI_CHART_BARS.map((bar) => (
                    <span key={bar.label}>{bar.label}</span>
                  ))}
                </div>
              </div>

              <div className="hero-visual__tags hero-visual__layer-mid">
                <span className="tag-pill">Machine Learning</span>
                <span className="tag-pill">Data Analytics</span>
                <span className="tag-pill">React + SCSS</span>
              </div>
            </TiltCard>

            <div className="hero-visual__float-chip hero-visual__float-chip--bottom">
              <QrCode size={15} />
              <span>QR Project Access</span>
            </div>
          </motion.div>
        </section>

        {/* Quick Stats */}
        <section className="stats-grid" aria-label="Profile Highlights">
          {HERO_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
            >
              <TiltCard className="stat-card" maxTilt={6}>
                <div className="stat-card__label">{stat.label}</div>
                <div className="stat-card__value gradient-text">
                  {stat.value}
                </div>
                <div className="stat-card__detail">{stat.detail}</div>
              </TiltCard>
            </motion.div>
          ))}
        </section>

        {/* Flagship Project Spotlight */}
        <section className="spotlight" aria-label="Featured Project Spotlight">
          <TiltCard className="spotlight__card" maxTilt={4}>
            <div className="spotlight__grid">
              <div>
                <span className="tag-pill">
                  <Sparkles size={13} />
                  {STUDENT_PERFORMANCE_ANALYZER.status}
                </span>
                <h2 className="spotlight__title">
                  {STUDENT_PERFORMANCE_ANALYZER.title}
                </h2>
                <p className="spotlight__desc">
                  {STUDENT_PERFORMANCE_ANALYZER.description}
                </p>

                <div className="hero-visual__tags">
                  {STUDENT_PERFORMANCE_ANALYZER.techStack.map((tech) => (
                    <span key={tech} className="tag-pill">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="spotlight__actions">
                  <Link to="/projects" className="btn btn--primary">
                    <QrCode size={17} />
                    Open QR &amp; Project Details
                  </Link>
                  <a
                    href={STUDENT_PERFORMANCE_ANALYZER.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn--glass"
                  >
                    <ExternalLink size={17} />
                    Launch Link
                  </a>
                </div>
              </div>

              <div className="spotlight__metrics">
                {STUDENT_PERFORMANCE_ANALYZER.metrics.map((metric) => (
                  <div key={metric.label} className="spotlight__metric-box">
                    <span>{metric.label}</span>
                    <strong>{metric.value}</strong>
                  </div>
                ))}
              </div>
            </div>
          </TiltCard>
        </section>

        {/* Quick Explore Grid */}
        <section className="quick-nav-grid" aria-label="Explore Sections">
          {EXPLORE_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.to}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <TiltCard className="quick-nav-card" maxTilt={7}>
                  <div>
                    <div className="quick-nav-card__icon">
                      <Icon size={20} />
                    </div>
                    <h3>{card.title}</h3>
                    <p>{card.desc}</p>
                  </div>
                  <Link to={card.to} className="quick-nav-card__cta">
                    <span>{card.cta}</span>
                    <ArrowRight size={16} />
                  </Link>
                </TiltCard>
              </motion.div>
            );
          })}
        </section>
      </div>
    </div>
  );
}
