import { useRef } from 'react';
import './TiltCard.scss';

/**
 * Reusable 3D perspective tilt card with pointer-tracking glare effect.
 * Updates DOM CSS variables directly (zero React re-renders on mouse move).
 */
export default function TiltCard({
  children,
  className = '',
  maxTilt = 8,
  holographic = false,
  disabled = false,
  onTiltChange,
  ...rest
}) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (disabled || !cardRef.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const el = cardRef.current;
    const rect = el.getBoundingClientRect();
    const percentX = (e.clientX - rect.left) / rect.width;
    const percentY = (e.clientY - rect.top) / rect.height;

    const rotateY = (percentX - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - percentY) * maxTilt * 2;
    const angle =
      (Math.atan2(percentY - 0.5, percentX - 0.5) * 180) / Math.PI + 90;

    el.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    el.style.setProperty('--glare-x', `${(percentX * 100).toFixed(1)}%`);
    el.style.setProperty('--glare-y', `${(percentY * 100).toFixed(1)}%`);
    el.style.setProperty('--glare-angle', `${angle.toFixed(1)}deg`);

    if (onTiltChange) {
      onTiltChange({ rx: rotateX, ry: rotateY });
    }
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (el) {
      el.style.transform = 'rotateX(0deg) rotateY(0deg)';
      el.style.setProperty('--glare-x', '50%');
      el.style.setProperty('--glare-y', '50%');
      el.style.setProperty('--glare-angle', '45deg');
    }

    if (onTiltChange) {
      onTiltChange({ rx: 0, ry: 0 });
    }
  };

  return (
    <div className="tilt-card-wrapper">
      <div
        ref={cardRef}
        className={`glass-card tilt-card ${
          holographic ? 'tilt-card--holo' : ''
        } ${className}`.trim()}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        {...rest}
      >
        <div className="tilt-card__glare" aria-hidden="true" />
        <div className="tilt-card__content">{children}</div>
      </div>
    </div>
  );
}
