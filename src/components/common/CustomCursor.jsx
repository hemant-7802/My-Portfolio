import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import './CustomCursor.scss';

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, [role="button"], [data-cursor="pointer"]';

/**
 * Smooth trailing custom cursor for desktop mouse/trackpad devices.
 * Automatically disables itself on touch screens or reduced-motion setups.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  // Smooth spring for outer ring, snappier spring for inner dot
  const ringX = useSpring(rawX, { stiffness: 320, damping: 28, mass: 0.4 });
  const ringY = useSpring(rawY, { stiffness: 320, damping: 28, mass: 0.4 });
  const dotX = useSpring(rawX, { stiffness: 900, damping: 42, mass: 0.2 });
  const dotY = useSpring(rawY, { stiffness: 900, damping: 42, mass: 0.2 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateAvailability = () => {
      const active = finePointer.matches && !reducedMotion.matches;
      setEnabled(active);
      document.body.classList.toggle('has-custom-cursor', active);
    };

    updateAvailability();
    finePointer.addEventListener('change', updateAvailability);
    reducedMotion.addEventListener('change', updateAvailability);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      finePointer.removeEventListener('change', updateAvailability);
      reducedMotion.removeEventListener('change', updateAvailability);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    const handleMove = (e) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setIsVisible(true);
    };

    const handleLeave = () => setIsVisible(false);
    const handleEnter = () => setIsVisible(true);
    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);

    const handleOver = (e) => {
      if (e.target instanceof Element && e.target.closest(INTERACTIVE_SELECTOR)) {
        setIsHovering(true);
      }
    };

    const handleOut = (e) => {
      if (
        e.relatedTarget instanceof Element &&
        e.relatedTarget.closest(INTERACTIVE_SELECTOR)
      ) {
        return;
      }
      setIsHovering(false);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    document.addEventListener('mouseover', handleOver);
    document.addEventListener('mouseout', handleOut);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseout', handleOut);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled || !isVisible) return null;

  return (
    <div className="custom-cursor" aria-hidden="true">
      <motion.div
        className={`custom-cursor__ring ${
          isHovering ? 'custom-cursor__ring--hover' : ''
        } ${isPressed ? 'custom-cursor__ring--pressed' : ''}`}
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
      />
      <motion.div
        className={`custom-cursor__dot ${
          isHovering ? 'custom-cursor__dot--hover' : ''
        }`}
        style={{ x: dotX, y: dotY, translateX: '-50%', translateY: '-50%' }}
      />
    </div>
  );
}
