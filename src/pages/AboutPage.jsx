import { motion } from 'framer-motion';
import {
  BarChart3,
  BrainCircuit,
  Code2,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  Sparkles,
  User,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import ProfileAvatar from '../components/common/ProfileAvatar';
import SectionHeading from '../components/common/SectionHeading';
import TiltCard from '../components/common/TiltCard';
import {
  ABOUT_PILLARS,
  PROFILE,
  WORKFLOW_STEPS,
} from '../data/portfolioData';
import './AboutPage.scss';

const PILLAR_ICONS = {
  BrainCircuit,
  BarChart3,
  Code2,
  Sparkles,
};

/**
 * About Me page detailing Hemant Bhargav's MCA AI & Data Science background,
 * core strengths, and analytical-to-UI workflow.
 */
export default function AboutPage() {
  return (
    <section className="page-section about-page">
      <div className="container">
        <SectionHeading
          eyebrow="About Me"
          icon={User}
          title="Bridging AI Models &"
          highlight="Human-Centered UI"
          subtitle="An MCA AI & Data Science candidate passionate about turning data complexity into clear, interactive digital products."
        />

        {/* Profile & Narrative */}
        <div className="about-page__intro-grid">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <TiltCard className="about-page__profile-card" maxTilt={7}>
              <div className="about-page__avatar-wrap">
                <ProfileAvatar size="lg" />
                <div className="about-page__profile-meta">
                  <h2 className="name-display">{PROFILE.name}</h2>
                  <p>{PROFILE.role}</p>
                </div>
              </div>

              <div className="about-page__facts">
                <div className="about-page__fact-row">
                  <GraduationCap size={18} />
                  <span>MCA — Vivekananda Global University (2026 – Pursuing)</span>
                </div>
                <div className="about-page__fact-row">
                  <Sparkles size={18} />
                  <span>Creator of Student Performance Analyzer</span>
                </div>
                <div className="about-page__fact-row">
                  <MapPin size={18} />
                  <span>From {PROFILE.location}</span>
                </div>
              </div>

              <div className="about-page__profile-actions">
                <Link to="/resume" className="btn btn--primary">
                  <FileText size={16} />
                  View Resume
                </Link>
                <Link to="/contact" className="btn btn--glass">
                  <Mail size={16} />
                  Contact Me
                </Link>
              </div>
            </TiltCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <div className="glass-card about-page__story-card">
              <h2>
                My Background in <span className="gradient-text">AI &amp; UI</span>
              </h2>
              {PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Core Focus Pillars */}
        <h2 className="about-page__pillars-title">
          Core Focus <span className="gradient-text">Pillars</span>
        </h2>
        <div className="about-page__pillars-grid">
          {ABOUT_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[pillar.icon] || Sparkles;
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
              >
                <TiltCard className="about-page__pillar-card" maxTilt={6}>
                  <div className="about-page__pillar-icon">
                    <Icon size={21} />
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

        {/* Approach / Workflow */}
        <h2 className="about-page__pillars-title">
          How I <span className="gradient-text">Build</span>
        </h2>
        <div className="about-page__workflow">
          {WORKFLOW_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
            >
              <TiltCard className="about-page__workflow-card" maxTilt={6}>
                <span>STEP {item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
