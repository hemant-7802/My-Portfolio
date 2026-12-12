import { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  QrCode,
  Sparkles,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { GithubIcon } from '../common/BrandIcons';
import TiltCard from '../common/TiltCard';
import { STUDENT_PERFORMANCE_ANALYZER } from '../../data/portfolioData';
import './SpaQrShowcase.scss';

/**
 * Dedicated showcase for Hemant Bhargav's Student Performance Analyzer project,
 * offering both direct web links and a scannable QR code switcher.
 */
export default function SpaQrShowcase() {
  const [qrTarget, setQrTarget] = useState('live');
  const [copied, setCopied] = useState(false);

  const activeUrl =
    qrTarget === 'live'
      ? STUDENT_PERFORMANCE_ANALYZER.liveUrl
      : STUDENT_PERFORMANCE_ANALYZER.repoUrl;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="spa-showcase" aria-label="Student Performance Analyzer">
      <TiltCard className="spa-showcase__card" maxTilt={4}>
        <div className="spa-showcase__grid">
          {/* Left: Project Overview */}
          <div>
            <span className="tag-pill spa-showcase__eyebrow">
              <Sparkles size={13} />
              {STUDENT_PERFORMANCE_ANALYZER.status} •{' '}
              {STUDENT_PERFORMANCE_ANALYZER.category}
            </span>

            <h2 className="spa-showcase__title">
              {STUDENT_PERFORMANCE_ANALYZER.title}
            </h2>

            <p className="spa-showcase__desc">
              {STUDENT_PERFORMANCE_ANALYZER.description}
            </p>

            <ul className="spa-showcase__highlights">
              {STUDENT_PERFORMANCE_ANALYZER.highlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={17} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="spa-showcase__tags">
              {STUDENT_PERFORMANCE_ANALYZER.techStack.map((tech) => (
                <span key={tech} className="tag-pill">
                  {tech}
                </span>
              ))}
            </div>

            <div className="spa-showcase__actions">
              <a
                href={STUDENT_PERFORMANCE_ANALYZER.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn--primary"
              >
                <ExternalLink size={17} />
                Open Project Link
              </a>
              <a
                href={STUDENT_PERFORMANCE_ANALYZER.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn--glass"
              >
                <GithubIcon size={17} />
                View Repository
              </a>
            </div>
          </div>

          {/* Right: Scannable QR Code + Copy Link Section */}
          <div className="spa-showcase__qr-panel">
            <div className="spa-showcase__qr-mode" role="group" aria-label="QR target URL">
              <button
                type="button"
                className={`spa-showcase__qr-tab ${
                  qrTarget === 'live' ? 'is-active' : ''
                }`}
                onClick={() => setQrTarget('live')}
              >
                Live Link QR
              </button>
              <button
                type="button"
                className={`spa-showcase__qr-tab ${
                  qrTarget === 'repo' ? 'is-active' : ''
                }`}
                onClick={() => setQrTarget('repo')}
              >
                GitHub QR
              </button>
            </div>

            <div className="spa-showcase__qr-frame">
              <QRCodeSVG
                value={activeUrl}
                size={168}
                bgColor="#ffffff"
                fgColor="#070b14"
                level="M"
              />
            </div>

            <p className="spa-showcase__qr-caption">
              <QrCode
                size={15}
                style={{
                  display: 'inline',
                  verticalAlign: '-2px',
                  marginRight: '0.35rem',
                  color: 'var(--accent-primary)',
                }}
              />
              Scan with your phone camera or copy the direct{' '}
              {qrTarget === 'live' ? 'project link' : 'repository URL'} below.
            </p>

            <div className="spa-showcase__copy-row">
              <span className="spa-showcase__url-text" title={activeUrl}>
                {activeUrl}
              </span>
              <button
                type="button"
                className="spa-showcase__copy-btn"
                onClick={handleCopy}
                aria-label="Copy project URL"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>
        </div>
      </TiltCard>
    </section>
  );
}
