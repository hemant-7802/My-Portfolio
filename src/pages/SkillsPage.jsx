import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Cpu, Layers } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';
import TiltCard from '../components/common/TiltCard';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import './SkillsPage.scss';

const CORE_COMPETENCIES = [
  'Exploratory Data Analysis',
  'Predictive Modeling',
  'Feature Engineering',
  'React Component Architecture',
  'SCSS Design Systems',
  'Responsive Glassmorphism UI',
  'Framer Motion Animations',
  'Git & Modular Workflows',
];

/**
 * Skills page with category filtering, animated proficiency meters,
 * and interactive 3D tilt skill cards.
 */
export default function SkillsPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filterOptions = [
    { id: 'all', label: 'All Skills' },
    ...SKILL_CATEGORIES.map((cat) => ({ id: cat.id, label: cat.label })),
  ];

  const visibleCategories =
    activeCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeCategory);

  return (
    <section className="page-section skills-page">
      <div className="container">
        <SectionHeading
          eyebrow="Technical Stack"
          icon={Cpu}
          title="Skills &"
          highlight="Capabilities"
          subtitle="A balanced toolkit spanning MCA AI & Data Science modeling, analytics visualization, and modern frontend engineering."
        />

        {/* Category Filter Tabs */}
        <div
          className="skills-page__filters"
          role="tablist"
          aria-label="Filter skills by category"
        >
          {filterOptions.map((option) => {
            const isActive = activeCategory === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`skills-page__filter-btn ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(option.id)}
              >
                {isActive && (
                  <motion.span
                    layoutId="skillsFilterPill"
                    className="skills-page__filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="skills-page__filter-label">{option.label}</span>
              </button>
            );
          })}
        </div>

        {/* Skill Category Groups */}
        <div className="skills-page__groups">
          {visibleCategories.map((category) => (
            <div key={category.id}>
              <div className="skills-page__group-header">
                <div className="skills-page__group-title-row">
                  <h2>{category.label}</h2>
                  {category.status && (
                    <span className="tag-pill skills-page__learning-pill">
                      <BookOpen size={13} />
                      {category.status}
                    </span>
                  )}
                </div>
                <p>{category.description}</p>
              </div>

              <div className="skills-page__grid">
                {category.skills.map((skill, idx) => {
                  const isLearning = Boolean(skill.status);
                  return (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.35, delay: idx * 0.05 }}
                    >
                      <TiltCard className="skills-page__card" maxTilt={7}>
                        <div>
                          <div className="skills-page__card-top">
                            <h3>{skill.name}</h3>
                            {isLearning ? (
                              <span className="skills-page__learning-badge">
                                {skill.status}
                              </span>
                            ) : (
                              <span className="skills-page__percent">
                                {skill.level}%
                              </span>
                            )}
                          </div>
                          <p className="skills-page__tag">{skill.tag}</p>
                        </div>

                        {isLearning ? (
                          <div
                            className="skills-page__bar-track"
                            aria-label={`${skill.name}: ${skill.status}`}
                          >
                            <motion.div
                              className="skills-page__bar-fill skills-page__bar-fill--learning"
                              initial={{ x: '-60%' }}
                              animate={{ x: '120%' }}
                              transition={{
                                duration: 2.2,
                                repeat: Infinity,
                                ease: 'easeInOut',
                                delay: idx * 0.15,
                              }}
                            />
                          </div>
                        ) : (
                          <div
                            className="skills-page__bar-track"
                            aria-label={`${skill.name} proficiency ${skill.level}%`}
                          >
                            <motion.div
                              className="skills-page__bar-fill"
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true, amount: 0.4 }}
                              transition={{
                                duration: 0.75,
                                delay: 0.1 + idx * 0.05,
                                ease: [0.16, 1, 0.3, 1],
                              }}
                            />
                          </div>
                        )}
                      </TiltCard>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Core Competencies Strip */}
        <div className="glass-card skills-page__summary">
          <h2>
            <Layers
              size={18}
              style={{
                display: 'inline',
                verticalAlign: '-3px',
                marginRight: '0.5rem',
                color: 'var(--accent-primary)',
              }}
            />
            Cross-Disciplinary Focus
          </h2>
          <p>
            Combining analytical rigor from postgraduate AI &amp; Data Science
            coursework with responsive, component-driven web craftsmanship.
          </p>
          <div className="skills-page__competencies">
            {CORE_COMPETENCIES.map((item) => (
              <span key={item} className="tag-pill">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
