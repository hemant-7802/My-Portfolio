import { useState } from 'react';
import { PROFILE } from '../../data/portfolioData';
import './ProfileAvatar.scss';

/**
 * Circular avatar displaying the user's photo (`/profile-photo.jpg` in public/)
 * with an automatic fallback to a custom-illustrated SVG developer avatar.
 */
export default function ProfileAvatar({ size = 'md', src, className = '' }) {
  const [imgFailed, setImgFailed] = useState(false);
  const imageSrc = src || PROFILE.avatarUrl;

  return (
    <div className={`profile-avatar profile-avatar--${size} ${className}`.trim()}>
      <div className="profile-avatar__inner">
        {!imgFailed && imageSrc ? (
          <img
            key={imageSrc}
            src={imageSrc}
            alt={PROFILE.name}
            className="profile-avatar__img"
            decoding="async"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <svg
            viewBox="0 0 100 100"
            className="profile-avatar__svg"
            role="img"
            aria-label={`${PROFILE.name} Avatar`}
          >
            <defs>
              <linearGradient id="avatarBg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1e1136" />
                <stop offset="100%" stopColor="#090612" />
              </linearGradient>
              <linearGradient id="avatarShirt" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#c4b5fd" />
                <stop offset="55%" stopColor="#c084fc" />
                <stop offset="100%" stopColor="#f472b6" />
              </linearGradient>
            </defs>
            <rect width="100" height="100" fill="url(#avatarBg)" />
            {/* Ambient halo */}
            <circle cx="50" cy="40" r="30" fill="#e879f9" opacity="0.16" />
            {/* Shoulders / Collar */}
            <path
              d="M18 96 C20 72, 36 65, 50 65 C64 65, 80 72, 82 96 Z"
              fill="url(#avatarShirt)"
            />
            <path d="M42 65 L50 78 L58 65 Z" fill="#ecfdf5" opacity="0.9" />
            {/* Neck */}
            <rect x="43" y="54" width="14" height="14" rx="6" fill="#e5b899" />
            {/* Head */}
            <circle cx="50" cy="40" r="18" fill="#ecc4a6" />
            {/* Hair */}
            <path
              d="M32 38 C32 22, 43 18, 53 19 C64 20, 69 27, 68 38 C66 30, 58 27, 50 28 C41 28, 35 31, 32 38 Z"
              fill="#0f172a"
            />
            {/* Minimal facial expression */}
            <circle cx="43.5" cy="40" r="1.7" fill="#0f172a" />
            <circle cx="56.5" cy="40" r="1.7" fill="#0f172a" />
            <path
              d="M44 47 Q50 52 56 47"
              fill="none"
              stroke="#7c4a32"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        )}
      </div>
    </div>
  );
}
