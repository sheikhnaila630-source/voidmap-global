export function LogoMark({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="voidGold" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F3DFB9" />
          <stop offset="50%" stopColor="#D4A857" />
          <stop offset="100%" stopColor="#8C6322" />
        </linearGradient>
        <linearGradient id="voidSilver" x1="56" y1="8" x2="8" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#64748B" stopOpacity="0.25" />
        </linearGradient>
      </defs>
      <path
        d="M32 4C47.464 4 60 16.536 60 32C60 38.68 57.65 44.81 53.73 49.62"
        stroke="url(#voidSilver)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M32 60C16.536 60 4 47.464 4 32C4 25.32 6.35 19.19 10.27 14.38"
        stroke="url(#voidGold)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <ellipse
        cx="32"
        cy="32"
        rx="25"
        ry="9.5"
        transform="rotate(-28 32 32)"
        stroke="url(#voidGold)"
        strokeWidth="1.4"
        strokeOpacity="0.85"
      />
      <polygon points="32,13 47,32 32,51 17,32" fill="#07080B" stroke="url(#voidSilver)" strokeWidth="1.5" />
      <path d="M17 32L32 26L47 32L32 38L17 32Z" fill="url(#voidGold)" fillOpacity="0.16" />
      <circle cx="32" cy="32" r="3.6" fill="url(#voidGold)" />
      <circle cx="32" cy="32" r="6.8" stroke="#E5C384" strokeWidth="0.8" strokeDasharray="2 3" />
    </svg>
  );
}
