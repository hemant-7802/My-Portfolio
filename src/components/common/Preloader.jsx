import { useCallback, useEffect, useRef, useState } from 'react';
import { PROFILE } from '../../data/portfolioData';
import './Preloader.scss';

const LOADER_DURATION_MS = 1800;
const FAILSAFE_EXIT_MS = 2300;

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

/**
 * Luxury architectural preloader with an Editorial Serif HB crest,
 * DOM-updated eased counter, and guaranteed split-curtain exit.
 */
export default function Preloader({ onComplete }) {
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return true;
    }
    return false;
  });

  const counterRef = useRef(null);
  const rafRef = useRef(null);
  const doneTimerRef = useRef(null);
  const exitStartedRef = useRef(false);

  const triggerExit = useCallback(() => {
    if (exitStartedRef.current) return;
    exitStartedRef.current = true;
    cancelAnimationFrame(rafRef.current);

    if (counterRef.current) {
      counterRef.current.textContent = '100';
    }
    setExiting(true);

    doneTimerRef.current = setTimeout(() => {
      setDone(true);
      if (onComplete) onComplete();
    }, 680);
  }, [onComplete]);

  useEffect(() => {
    return () => clearTimeout(doneTimerRef.current);
  }, []);

  useEffect(() => {
    if (done) {
      if (onComplete) onComplete();
      return undefined;
    }

    const start = performance.now();
    const failsafeTimer = setTimeout(triggerExit, FAILSAFE_EXIT_MS);

    function frame(now) {
      const progress = Math.min(1, (now - start) / LOADER_DURATION_MS);
      const value = Math.min(99, Math.floor(easeOutCubic(progress) * 100));

      if (counterRef.current) {
        counterRef.current.textContent = String(
          progress >= 1 ? 100 : value
        ).padStart(2, '0');
      }

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(frame);
      } else {
        clearTimeout(failsafeTimer);
        triggerExit();
      }
    }

    rafRef.current = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(rafRef.current);
      clearTimeout(failsafeTimer);
    };
  }, [done, onComplete, triggerExit]);

  if (done) return null;

  return (
    <div
      className={`preloader ${exiting ? 'is-exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className="preloader__curtain preloader__curtain--top" />
      <div className="preloader__curtain preloader__curtain--bottom" />

      <div className="preloader__stage">
        <svg
          className="preloader__crest"
          viewBox="0 0 100 100"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="preloaderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f5ebff" />
              <stop offset="50%" stopColor="#c084fc" />
              <stop offset="100%" stopColor="#f472b6" />
            </linearGradient>
          </defs>
          <rect
            x="6"
            y="6"
            width="88"
            height="88"
            rx="24"
            stroke="url(#preloaderGrad)"
            strokeWidth="1.4"
            className="preloader__draw-frame"
            opacity="1"
          />
          <rect
            x="12"
            y="12"
            width="76"
            height="76"
            rx="19"
            stroke="url(#preloaderGrad)"
            strokeWidth="0.75"
            className="preloader__draw-frame"
            opacity="0.55"
          />
          <text
            x="50"
            y="60"
            textAnchor="middle"
            fill="url(#preloaderGrad)"
            fontSize="34"
            letterSpacing="2"
            className="preloader__crest-letters"
          >
            {PROFILE.initials}
          </text>
        </svg>

        <div className="preloader__mask">
          <span className="preloader__reveal preloader__reveal--one">
            <span className="preloader__wordmark">{PROFILE.name}</span>
          </span>
        </div>

        <div className="preloader__horizon" aria-hidden="true" />

        <div className="preloader__mask">
          <span className="preloader__reveal preloader__reveal--two preloader__subtitle">
            {PROFILE.role} • Portfolio
          </span>
        </div>
      </div>

      <div className="preloader__footer">
        <div className="preloader__meta">
          Jaipur, India
          <span>Spatial Edition</span>
        </div>

        <div className="preloader__counter-wrap">
          <span ref={counterRef} className="preloader__counter">
            00
          </span>
          <span className="preloader__pct-sign">%</span>
        </div>

        <button
          type="button"
          className="preloader__skip"
          onClick={triggerExit}
        >
          Skip →
        </button>
      </div>
    </div>
  );
}
