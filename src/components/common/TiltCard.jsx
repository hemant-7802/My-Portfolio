import { useRef, useState } from 'react';
import './TiltCard.scss';

/**
 * Reusable 3D perspective tilt card with pointer-tracking glare effect.
 * Automatically stays flat on touch devices or when disabled.
 */
export default function TiltCard({
  children,
  className = '',
  maxTilt = 8,
  disabled = false,
  ...rest
}) {
  const cardRef = useRef(null);
  const [styleVars, setStyleVars] = useState({
    transform: 'rotateX(0deg) rotateY(0deg)',
    '--glare-x': '50%',
    '--glare-y': '50%',
  });

  const handleMouseMove = (e) => {
    if (disabled || !cardRef.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const percentX = x / rect.width;
    const percentY = y / rect.height;

    const rotateY = (percentX - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - percentY) * maxTilt * 2;

    setStyleVars({
      transform: `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`,
      '--glare-x': `${(percentX * 100).toFixed(1)}%`,
      '--glare-y': `${(percentY * 100).toFixed(1)}%`,
    });
  };

  const handleMouseLeave = () => {
    setStyleVars({
      transform: 'rotateX(0deg) rotateY(0deg)',
      '--glare-x': '50%',
      '--glare-y': '50%',
    });
  };

  return (
    <div className="tilt-card-wrapper">
      <div
        ref={cardRef}
        className={`glass-card tilt-card ${className}`.trim()}
        style={styleVars}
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
