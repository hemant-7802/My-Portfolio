import { motion } from 'framer-motion';
import './SectionHeading.scss';

/**
 * Reusable animated heading block for sections and pages.
 */
export default function SectionHeading({
  eyebrow,
  icon: Icon,
  title,
  highlight,
  subtitle,
  align = 'left',
}) {
  return (
    <motion.header
      className={`section-heading ${align === 'center' ? 'section-heading--center' : ''}`}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      {eyebrow && (
        <span className="tag-pill section-heading__eyebrow">
          {Icon && <Icon size={14} />}
          {eyebrow}
        </span>
      )}

      <h1 className="section-heading__title">
        {title}{' '}
        {highlight && <span className="gradient-text">{highlight}</span>}
      </h1>

      {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
    </motion.header>
  );
}
