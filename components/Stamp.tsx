// The green counterpart to the red loop: a hand-inked "got it" stamp.
export function Stamp({ label }: { label: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 200 120" className="stamp pointer-events-none absolute right-1 -top-4 z-10 w-36 overflow-visible">
      <filter id="ink" x="-20%" y="-20%" width="140%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="7" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="4" />
      </filter>
      <g filter="url(#ink)" fill="none" stroke="#0f7a3d" strokeLinecap="round">
        <ellipse cx="100" cy="60" rx="92" ry="52" fill="#ffffff" fillOpacity="0.9" stroke="none" />
        <path d="M58 14C112 0 194 18 193 60C192 98 144 112 96 111C46 110 8 94 8 62C8 30 52 10 122 12C146 13 164 19 176 27" strokeWidth="6" />
        <path d="M46 28C84 14 178 24 176 62C174 94 128 100 92 99C52 98 24 84 25 61C26 44 40 32 62 25" strokeWidth="2.5" />
        <text x="100" y="72" textAnchor="middle" stroke="none" fill="#0f7a3d" fontFamily="'Permanent Marker', cursive" fontSize={label.length > 7 ? 29 : 36}>{label}</text>
      </g>
    </svg>
  );
}
