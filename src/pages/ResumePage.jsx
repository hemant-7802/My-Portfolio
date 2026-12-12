import { motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  Code2,
  FileText,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  Phone,
  Printer,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import ProfileAvatar from '../components/common/ProfileAvatar';
import SectionHeading from '../components/common/SectionHeading';
import TiltCard from '../components/common/TiltCard';
import { PROFILE, RESUME_DATA } from '../data/portfolioData';
import './ResumePage.scss';

/**
 * Resume page presenting Hemant Bhargav's education, skills, languages,
 * project experience, and printable CV option.
 */
export default function ResumePage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section className="page-section resume-page">
      <div className="container">
        <SectionHeading
          eyebrow="Curriculum Vitae"
          icon={FileText}
          title="Education &"
          highlight="Resume"
          subtitle="Academic journey, technical skills, languages, and flagship projects in one structured, printable resume."
        />

        {/* CV Header Card */}
        <div className="glass-card resume-page__header-card">
          <div className="resume-page__identity">
            <ProfileAvatar size="xl" src={PROFILE.resumePhotoUrl} />
            <div className="resume-page__identity-info">
              <h2 className="name-display">{PROFILE.name}</h2>
              <p>{PROFILE.role}</p>
              <div className="resume-page__meta-pills">
                <span className="tag-pill">
                  <MapPin size={12} />
                  {PROFILE.location}
                </span>
                <span className="tag-pill">
                  <Phone size={12} />
                  {PROFILE.phone}
                </span>
                <span className="tag-pill">
                  <Mail size={12} />
                  {PROFILE.email}
                </span>
              </div>
            </div>
          </div>

          <div className="resume-page__actions">
            <button
              type="button"
              className="btn btn--primary"
              onClick={handlePrint}
            >
              <Printer size={17} />
              Print / Save PDF
            </button>
            <Link to="/contact" className="btn btn--glass">
              <Mail size={17} />
              Contact Me
            </Link>
          </div>
        </div>

        {/* Summary */}
        <div className="glass-card resume-page__summary">
          <h3>Profile</h3>
          <p>{RESUME_DATA.summary}</p>
        </div>

        {/* Education & Experience Timelines */}
        <div className="resume-page__columns">
          {/* Education Column */}
          <div>
            <h3 className="resume-page__col-title">
              <GraduationCap size={22} />
              Education
            </h3>
            <div className="resume-page__timeline">
              {RESUME_DATA.education.map((edu, idx) => (
                <motion.div
                  key={`${edu.degree}-${edu.period}`}
                  className="resume-page__timeline-item"
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                >
                  <span className="resume-page__timeline-dot" aria-hidden="true" />
                  <TiltCard className="resume-page__card" maxTilt={5}>
                    <span className="tag-pill resume-page__period">
                      {edu.period}
                    </span>
                    <h4>{edu.degree}</h4>
                    <p className="resume-page__org">
                      {edu.specialization} • {edu.institution}
                    </p>
                    <ul className="resume-page__points">
                      {edu.highlights.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Projects & Experience Column */}
          <div>
            <h3 className="resume-page__col-title">
              <Briefcase size={22} />
              Projects &amp; Experience
            </h3>
            <div className="resume-page__timeline">
              {RESUME_DATA.experienceAndProjects.map((exp, idx) => (
                <motion.div
                  key={exp.role}
                  className="resume-page__timeline-item"
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                >
                  <span className="resume-page__timeline-dot" aria-hidden="true" />
                  <TiltCard className="resume-page__card" maxTilt={5}>
                    <span className="tag-pill resume-page__period">
                      {exp.period}
                    </span>
                    <h4>{exp.role}</h4>
                    <p className="resume-page__org">{exp.org}</p>
                    <ul className="resume-page__points">
                      {exp.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Resume Skills & Languages */}
        <div className="resume-page__extras-grid">
          <div className="glass-card resume-page__extra-card">
            <h3>
              <Code2 size={20} />
              Core Resume Skills
            </h3>
            <div className="resume-page__dot-list">
              {RESUME_DATA.resumeSkills.map((skill) => (
                <div key={skill.name} className="resume-page__dot-row">
                  <span>{skill.name}</span>
                  <div
                    className="resume-page__dots"
                    aria-label={`${skill.name}: ${skill.rating} out of 5`}
                  >
                    {[1, 2, 3, 4, 5].map((dot) => (
                      <span
                        key={dot}
                        className={`resume-page__dot ${
                          dot <= skill.rating ? 'is-filled' : ''
                        }`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card resume-page__extra-card">
            <h3>
              <Languages size={20} />
              Languages
            </h3>
            <div className="resume-page__lang-list">
              {RESUME_DATA.languages.map((lang) => (
                <span key={lang} className="tag-pill">
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Certifications */}
        <h3 className="resume-page__col-title">
          <Award size={22} />
          Certifications &amp; Highlights
        </h3>
        <div className="resume-page__certs-grid">
          {RESUME_DATA.certifications.map((cert, idx) => (
            <motion.div
              key={cert}
              className="resume-page__cert-item"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
            >
              <TiltCard className="resume-page__cert-card" maxTilt={5}>
                <Award size={20} />
                <span>{cert}</span>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
