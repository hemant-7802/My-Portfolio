import { useEffect, useRef } from 'react';
import { useTheme } from '../../hooks/useTheme';
import './NeuralBackground.scss';

/**
 * Lightweight interactive neural constellation canvas with cursor-connected edges
 * and a soft canvas-drawn spotlight aura (zero CSS blur repaint overhead).
 */
export default function NeuralBackground() {
  const canvasRef = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reducedMotion) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    const styles = getComputedStyle(document.documentElement);
    const dotColor =
      styles.getPropertyValue('--accent-primary').trim() || '#c4b5fd';
    const lineColor =
      styles.getPropertyValue('--accent-secondary').trim() || '#e879f9';

    const pointer = {
      x: window.innerWidth * 0.5,
      y: window.innerHeight * 0.35,
      active: false,
    };

    let nodes = [];
    let rafId = null;

    const initNodes = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const count = Math.min(
        42,
        Math.max(18, Math.floor((canvas.width * canvas.height) / 30000))
      );
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.48,
        vy: (Math.random() - 0.5) * 0.48,
        r: Math.random() * 1.8 + 1.1,
      }));
    };

    const handleMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    initNodes();
    window.addEventListener('resize', initNodes);
    window.addEventListener('mousemove', handleMove, { passive: true });

    const draw = () => {
      if (!document.hidden) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Soft canvas spotlight around active cursor (avoids expensive CSS blur)
        if (pointer.active) {
          const glow = ctx.createRadialGradient(
            pointer.x,
            pointer.y,
            0,
            pointer.x,
            pointer.y,
            220
          );
          glow.addColorStop(
            0,
            theme === 'dark'
              ? 'rgba(192, 132, 252, 0.14)'
              : 'rgba(147, 51, 234, 0.08)'
          );
          glow.addColorStop(1, 'transparent');
          ctx.fillStyle = glow;
          ctx.fillRect(pointer.x - 220, pointer.y - 220, 440, 440);
        }

        for (let i = 0; i < nodes.length; i += 1) {
          const n = nodes[i];
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
          if (n.y < 0 || n.y > canvas.height) n.vy *= -1;

          // Subtle magnetic drift toward pointer
          if (pointer.active) {
            const mdx = pointer.x - n.x;
            const mdy = pointer.y - n.y;
            const mDistSq = mdx * mdx + mdy * mdy;
            if (mDistSq < 28900 && mDistSq > 4) {
              const mDist = Math.sqrt(mDistSq);
              n.x += (mdx / mDist) * 0.45;
              n.y += (mdy / mDist) * 0.45;

              ctx.beginPath();
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(pointer.x, pointer.y);
              ctx.strokeStyle = lineColor;
              ctx.globalAlpha =
                (1 - mDist / 170) * (theme === 'dark' ? 0.34 : 0.22);
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          }

          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fillStyle = dotColor;
          ctx.globalAlpha = theme === 'dark' ? 0.55 : 0.42;
          ctx.fill();

          for (let j = i + 1; j < nodes.length; j += 1) {
            const m = nodes[j];
            const dx = n.x - m.x;
            const dy = n.y - m.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 18225) {
              const dist = Math.sqrt(distSq);
              ctx.beginPath();
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(m.x, m.y);
              ctx.strokeStyle = lineColor;
              ctx.globalAlpha =
                (1 - dist / 135) * (theme === 'dark' ? 0.24 : 0.16);
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          }
        }

        ctx.globalAlpha = 1;
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', initNodes);
      window.removeEventListener('mousemove', handleMove);
    };
  }, [theme]);

  return <canvas ref={canvasRef} className="neural-canvas" aria-hidden="true" />;
}
