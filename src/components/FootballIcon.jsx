import { useId } from 'react';

/**
 * Crisp multi-panel vector football SVG (replaces emoji usage).
 */
const FootballIcon = ({ size = 24, className = '', ariaHidden = true }) => {
  const uid = useId().replace(/:/g, '');
  const gradId = `ball-shade-${uid}`;
  const specId = `ball-spec-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden={ariaHidden}
    >
      <defs>
        <radialGradient id={gradId} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="58%" stopColor="#dfe4da" />
          <stop offset="88%" stopColor="#9aa397" />
          <stop offset="100%" stopColor="#5c645c" />
        </radialGradient>
        <radialGradient id={specId} cx="30%" cy="25%" r="35%">
          <stop offset="0%" stopColor="#c8f169" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#c8f169" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Outer sphere */}
      <circle cx="32" cy="32" r="29" fill={`url(#${gradId})`} stroke="#14181f" strokeWidth="2.2" />
      <circle cx="32" cy="32" r="29" fill={`url(#${specId})`} />

      {/* Center pentagon */}
      <polygon
        points="32,20 43.4,28.3 39,41.7 25,41.7 20.6,28.3"
        fill="#131820"
        stroke="#c8f169"
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />

      {/* Seam ribs radiating to outer edge patches */}
      <path
        d="M32 20 L32 8 M43.4 28.3 L55 24 M39 41.7 L46 52 M25 41.7 L18 52 M20.6 28.3 L9 24"
        stroke="#181e26"
        strokeWidth="1.9"
        strokeLinecap="round"
      />

      {/* Edge pentagon hints for 3D curvature */}
      <polygon points="32,3 39,8.5 35.5,11.5 28.5,11.5 25,8.5" fill="#131820" />
      <polygon points="59,21 56,29 52,27 52,21 56,18" fill="#131820" />
      <polygon points="5,21 8,18 12,21 12,27 8,29" fill="#131820" />
      <polygon points="48,55 41,57 40,52 46,49 50,51" fill="#131820" />
      <polygon points="16,55 14,51 18,49 24,52 23,57" fill="#131820" />

      {/* Crisp stitched rim */}
      <circle
        cx="32"
        cy="32"
        r="28.2"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="0.8"
      />
    </svg>
  );
};

export default FootballIcon;
