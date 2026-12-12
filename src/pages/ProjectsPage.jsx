import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Eye,
  ExternalLink,
  FolderGit2,
  X,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { GithubIcon } from '../components/common/BrandIcons';
import SectionHeading from '../components/common/SectionHeading';
import TiltCard from '../components/common/TiltCard';
import SpaQrShowcase from '../components/projects/SpaQrShowcase';
import { PROJECTS } from '../data/portfolioData';
import './ProjectsPage.scss';

const CATEGORIES = ['All', ...new Set(PROJECTS.map((project) => project.category))];

/**
 * Projects page featuring the Student Performance Analyzer QR & Link showcase,
 * category filter tabs, interactive 3D project cards, and a detail modal.
 */
export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  useEffect(() => {
    if (!activeProject) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  return (
    <section className="page-section projects-page">
      <div className="container">
        <SectionHeading
          eyebrow="Selected Work"
          icon={FolderGit2}
          title="Featured"
          highlight="Projects"
          subtitle="Explore my Student Performance Analyzer via direct link or QR code, alongside my live Real-Time Chat App."
        />

        {/* Flagship Student Performance Analyzer Link + QR Showcase */}
        <SpaQrShowcase />

        {/* Filter Header */}
        <div className="projects-page__bar">
          <h2>
            All <span className="gradient-text">Projects</span>
          </h2>

          <div
            className="projects-page__filters"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`projects-page__filter-btn ${
                    isActive ? 'is-active' : ''
                  }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projectFilterPill"
                      className="projects-page__filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="projects-page__filter-label">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Project Cards Grid */}
        <motion.div layout className="projects-page__grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
              >
                <TiltCard className="projects-page__card" maxTilt={6}>
                  <div>
                    <div className="projects-page__card-meta">
                      <span className="tag-pill">{project.category}</span>
                      <span className="projects-page__status">
                        {project.status}
                      </span>
                    </div>

                    <h3 className="projects-page__card-title">
                      {project.title}
                    </h3>
                    <p className="projects-page__card-tagline">
                      {project.tagline}
                    </p>
                    <p className="projects-page__card-desc">
                      {project.description}
                    </p>

                    <div className="projects-page__tags">
                      {project.techStack.map((tech) => (
                        <span key={tech} className="tag-pill">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="projects-page__card-actions">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn--primary"
                      style={{ padding: '0.58rem 1.05rem', fontSize: '0.84rem' }}
                    >
                      <ExternalLink size={15} />
                      Live Link
                    </a>

                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn--glass"
                      style={{ padding: '0.58rem 1.05rem', fontSize: '0.84rem' }}
                    >
                      <GithubIcon size={15} />
                      Code
                    </a>

                    <button
                      type="button"
                      className="projects-page__inspect-btn"
                      onClick={() => setActiveProject(project)}
                    >
                      <Eye size={15} />
                      Details
                    </button>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            className="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              className="project-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="project-modal__close"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
              >
                <X size={18} />
              </button>

              <span className="tag-pill">{activeProject.category}</span>
              <h3 id="project-modal-title" className="project-modal__title">
                {activeProject.title}
              </h3>
              <p className="project-modal__tagline">{activeProject.tagline}</p>
              <p className="project-modal__desc">{activeProject.description}</p>

              <ul className="project-modal__list">
                {activeProject.highlights.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={16} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="projects-page__tags">
                {activeProject.techStack.map((tech) => (
                  <span key={tech} className="tag-pill">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-modal__qr">
                <div className="project-modal__qr-frame">
                  <QRCodeSVG
                    value={activeProject.liveUrl}
                    size={112}
                    bgColor="#ffffff"
                    fgColor="#090612"
                    level="M"
                  />
                </div>
                <div className="project-modal__qr-info">
                  <strong>Scan Live Link</strong>
                  <span>{activeProject.liveUrl}</span>
                </div>
              </div>

              <div className="project-modal__actions">
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--primary"
                >
                  <ExternalLink size={16} />
                  Open Live Link
                </a>
                <a
                  href={activeProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--glass"
                >
                  <GithubIcon size={16} />
                  View Repository
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
