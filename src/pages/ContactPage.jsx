import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Send,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/common/BrandIcons';
import SectionHeading from '../components/common/SectionHeading';
import TiltCard from '../components/common/TiltCard';
import { PROFILE } from '../data/portfolioData';
import './ContactPage.scss';

const QUICK_TOPICS = [
  'Internship / Entry-Level Role',
  'Student Performance Analyzer',
  'AI & Data Science Collaboration',
  'Frontend React Project',
];

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function validateForm(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please write a message of at least 10 characters.';
  }
  return errors;
}

/**
 * Frontend-only Contact page with interactive validation, topic quick-fill,
 * email copy helper, and simulated submission preview.
 */
export default function ContactPage() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedPayload, setSubmittedPayload] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const receiverEmail = PROFILE.contactFormEmail || PROFILE.email;
  const mailtoHref = `mailto:${receiverEmail}?subject=${encodeURIComponent(
    formData.subject.trim() || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
  )}`;

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleTopicSelect = (topic) => {
    setFormData((prev) => ({ ...prev, subject: topic }));
    if (errors.subject) {
      setErrors((prev) => ({ ...prev, subject: '' }));
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(receiverEmail)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: formData.name.trim(),
            email: formData.email.trim(),
            subject: formData.subject.trim(),
            _subject: `[Portfolio Query] ${formData.subject.trim()}`,
            message: formData.message.trim(),
            _template: 'table',
          }),
        }
      );

      const result = await response.json().catch(() => ({}));
      if (!response.ok || (result.success !== 'true' && result.success !== true)) {
        throw new Error(
          result.message || 'Unable to send right now. Please try again.'
        );
      }

      setSubmittedPayload({ ...formData });
      setFormData(INITIAL_FORM);
    } catch (err) {
      setSubmitError(
        err?.message ||
          'Could not reach the email delivery service. You can send directly via your email app below.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="page-section contact-page">
      <div className="container">
        <SectionHeading
          eyebrow="Get in Touch"
          icon={Mail}
          title="Let's"
          highlight="Connect"
          subtitle="Have a question about my MCA AI & Data Science work, the Student Performance Analyzer, or an opportunity? Reach out below."
        />

        <div className="contact-page__grid">
          {/* Direct Connect Card */}
          <TiltCard className="contact-page__info-card" maxTilt={5}>
            <div className="contact-page__availability">
              <span className="contact-page__dot" aria-hidden="true" />
              <span>{PROFILE.availability}</span>
            </div>

            <h2 className="contact-page__info-title">
              Direct <span className="gradient-text">Channels</span>
            </h2>
            <p className="contact-page__info-desc">
              Prefer direct outreach? Copy my email address or connect via GitHub
              and LinkedIn.
            </p>

            <div className="contact-page__channels">
              <div className="contact-page__channel">
                <div className="contact-page__channel-left">
                  <Mail size={18} />
                  <div style={{ minWidth: 0 }}>
                    <span>Email</span>
                    <strong>{PROFILE.email}</strong>
                  </div>
                </div>
                <button
                  type="button"
                  className="contact-page__copy-btn"
                  onClick={handleCopyEmail}
                >
                  {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="contact-page__channel">
                <div className="contact-page__channel-left">
                  <Phone size={18} />
                  <div>
                    <span>Phone</span>
                    <strong>{PROFILE.phone}</strong>
                  </div>
                </div>
              </div>

              <div className="contact-page__channel">
                <div className="contact-page__channel-left">
                  <MapPin size={18} />
                  <div>
                    <span>Location</span>
                    <strong>{PROFILE.location}</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-page__socials">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn--glass"
              >
                <GithubIcon size={17} />
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn btn--glass"
              >
                <LinkedinIcon size={17} />
                LinkedIn
              </a>
            </div>

            <p className="contact-page__frontend-note">
              Frontend-only delivery: Form queries are sent directly to{' '}
              <strong>{receiverEmail}</strong> via FormSubmit (confirm the
              one-time activation link in Gmail on your first test submission).
            </p>
          </TiltCard>

          {/* Contact Form Card */}
          <div className="glass-card contact-page__form-card">
            {submittedPayload ? (
              <motion.div
                className="contact-page__success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <CheckCircle2 size={46} />
                <h3>Message Sent!</h3>
                <p>
                  Thanks, <strong>{submittedPayload.name}</strong>. Your query
                  has been sent to <strong>{receiverEmail}</strong>.
                </p>

                <div className="contact-page__preview-box">
                  <div>
                    <strong>From:</strong> {submittedPayload.name} (
                    {submittedPayload.email})
                  </div>
                  <div>
                    <strong>Subject:</strong> {submittedPayload.subject}
                  </div>
                  <div>
                    <strong>Message:</strong> {submittedPayload.message}
                  </div>
                </div>

                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => setSubmittedPayload(null)}
                >
                  <RotateCcw size={16} />
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <>
                <div
                  className="contact-page__topics"
                  aria-label="Quick topic suggestions"
                >
                  {QUICK_TOPICS.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      className={`contact-page__topic-chip ${
                        formData.subject === topic ? 'is-selected' : ''
                      }`}
                      onClick={() => handleTopicSelect(topic)}
                    >
                      {topic}
                    </button>
                  ))}
                </div>

                <form
                  className="contact-page__form"
                  onSubmit={handleSubmit}
                  noValidate
                >
                  <div className="contact-page__row">
                    <div className="contact-page__field">
                      <label htmlFor="contact-name">Full Name</label>
                      <input
                        id="contact-name"
                        type="text"
                        placeholder="e.g. Ananya Sharma"
                        value={formData.name}
                        onChange={handleChange('name')}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? 'contact-name-error' : undefined
                        }
                      />
                      {errors.name && (
                        <span
                          id="contact-name-error"
                          className="contact-page__error"
                        >
                          {errors.name}
                        </span>
                      )}
                    </div>

                    <div className="contact-page__field">
                      <label htmlFor="contact-email">Email Address</label>
                      <input
                        id="contact-email"
                        type="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleChange('email')}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? 'contact-email-error' : undefined
                        }
                      />
                      {errors.email && (
                        <span
                          id="contact-email-error"
                          className="contact-page__error"
                        >
                          {errors.email}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="contact-page__field">
                    <label htmlFor="contact-subject">Subject</label>
                    <input
                      id="contact-subject"
                      type="text"
                      placeholder="What would you like to discuss?"
                      value={formData.subject}
                      onChange={handleChange('subject')}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={
                        errors.subject ? 'contact-subject-error' : undefined
                      }
                    />
                    {errors.subject && (
                      <span
                        id="contact-subject-error"
                        className="contact-page__error"
                      >
                        {errors.subject}
                      </span>
                    )}
                  </div>

                  <div className="contact-page__field">
                    <label htmlFor="contact-message">
                      <span>Message</span>
                      <span className="contact-page__char-count">
                        {formData.message.length} / 500
                      </span>
                    </label>
                    <textarea
                      id="contact-message"
                      maxLength={500}
                      placeholder="Share details about your project, role, or question..."
                      value={formData.message}
                      onChange={handleChange('message')}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'contact-message-error' : undefined
                      }
                    />
                    {errors.message && (
                      <span
                        id="contact-message-error"
                        className="contact-page__error"
                      >
                        {errors.message}
                      </span>
                    )}
                  </div>

                  {submitError && (
                    <div className="contact-page__submit-error" role="alert">
                      <AlertCircle size={18} />
                      <div>
                        <p>{submitError}</p>
                        <a href={mailtoHref}>Open in Email App ({receiverEmail})</a>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn btn--primary"
                    disabled={isSubmitting}
                    style={{ justifySelf: 'start' }}
                  >
                    <Send size={16} />
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
