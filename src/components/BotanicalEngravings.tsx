import React, { useState } from 'react';

interface EngravingProps {
  className?: string;
}

export const SafeImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}> = ({ src, alt, className = '', loading = 'lazy' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F3EBD7] to-[#E6DAC0] p-6 text-center ${className}`}
      >
        <RoseSprayOrnament className="mb-3 h-14 w-14 text-[#303E26]" />
        <p className="font-serif italic text-base text-[#303E26]">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

export const MagnoliaSprigEngraving: React.FC<EngravingProps> = ({
  className = 'w-28 h-28',
}) => (
  <svg
    viewBox="0 0 140 140"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M20 120C44 96 66 72 96 42"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      data-draw="true"
    />
    <path
      d="M42 98C26 92 18 76 28 66C40 72 47 84 42 98Z"
      stroke="currentColor"
      strokeWidth="1.1"
      fill="#657044"
      fillOpacity="0.12"
      data-draw="true"
    />
    <path
      d="M52 88C66 96 82 92 84 78C72 74 58 78 52 88Z"
      stroke="currentColor"
      strokeWidth="1.1"
      fill="#657044"
      fillOpacity="0.12"
      data-draw="true"
    />
    <path
      d="M84 55C72 38 78 18 95 16C106 28 102 46 84 55Z"
      stroke="currentColor"
      strokeWidth="1.15"
      fill="#FBF7E9"
      fillOpacity="0.7"
      data-draw="true"
    />
    <path
      d="M88 57C102 42 122 44 126 60C114 70 96 68 88 57Z"
      stroke="currentColor"
      strokeWidth="1.15"
      fill="#FBF7E9"
      fillOpacity="0.7"
      data-draw="true"
    />
    <path
      d="M78 54C62 46 54 28 66 18C79 22 86 38 78 54Z"
      stroke="currentColor"
      strokeWidth="1.05"
      fill="#D9B4A2"
      fillOpacity="0.22"
      data-draw="true"
    />
    <circle cx="88" cy="52" r="4.5" stroke="#AB9256" strokeWidth="1" />
  </svg>
);

export const BotanicalBranchSVG: React.FC<EngravingProps> = ({
  className = 'w-64 h-80',
}) => (
  <svg
    viewBox="0 0 260 320"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M36 296C68 230 98 184 148 118C178 78 206 48 228 24"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      data-draw="true"
    />
    <path
      d="M74 228C40 218 24 190 38 168C58 178 78 200 74 228Z"
      stroke="currentColor"
      strokeWidth="1.1"
      data-draw="true"
    />
    <path
      d="M98 188C128 200 156 188 158 162C136 154 110 166 98 188Z"
      stroke="currentColor"
      strokeWidth="1.1"
      data-draw="true"
    />
    <path
      d="M126 146C92 134 78 104 94 84C114 96 132 120 126 146Z"
      stroke="currentColor"
      strokeWidth="1.1"
      data-draw="true"
    />
    <path
      d="M162 100C190 112 218 98 222 72C198 66 172 78 162 100Z"
      stroke="currentColor"
      strokeWidth="1.1"
      data-draw="true"
    />
    <circle cx="196" cy="48" r="14" stroke="#AB9256" strokeWidth="1" data-draw="true" />
    <circle cx="196" cy="48" r="6" stroke="#78232A" strokeWidth="0.9" data-draw="true" />
  </svg>
);

export const RoseSprayOrnament: React.FC<EngravingProps> = ({
  className = 'w-16 h-16',
}) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M40 22C48 22 54 28 53 37C52 46 44 51 36 50C27 49 23 41 25 33C27 26 33 22 40 22Z"
      stroke="currentColor"
      strokeWidth="1.1"
      fill="#D9B4A2"
      fillOpacity="0.25"
    />
    <path
      d="M36 31C40 29 44 32 44 36C44 40 39 43 35 41C31 39 32 33 36 31Z"
      stroke="#78232A"
      strokeWidth="1"
    />
    <path
      d="M26 44C15 44 8 51 12 59C20 59 27 52 26 44Z"
      stroke="currentColor"
      strokeWidth="1"
      fill="#657044"
      fillOpacity="0.16"
    />
    <path
      d="M52 43C63 42 70 50 65 58C57 58 51 51 52 43Z"
      stroke="currentColor"
      strokeWidth="1"
      fill="#657044"
      fillOpacity="0.16"
    />
    <path d="M39 50C39 59 37 67 34 73" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
  </svg>
);

export const AntiqueGoldSeal: React.FC<EngravingProps> = ({
  className = 'w-28 h-28',
}) => (
  <svg
    viewBox="0 0 140 140"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <path
        id="seal-text-path"
        d="M 70, 70 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
      />
    </defs>
    <circle cx="70" cy="70" r="66" stroke="#AB9256" strokeWidth="1" strokeDasharray="3 3" />
    <circle cx="70" cy="70" r="60" stroke="#AB9256" strokeWidth="0.9" />
    <circle cx="70" cy="70" r="37" stroke="#AB9256" strokeWidth="0.8" />
    <text
      fill="#303E26"
      fontSize="8.3"
      fontFamily="Montserrat, sans-serif"
      letterSpacing="2.4"
      fontWeight="600"
    >
      <textPath href="#seal-text-path" startOffset="3%">
        MS. RUBY&apos;S • ZACHARY, LA • EST. 2026 •
      </textPath>
    </text>
    <path
      d="M58 73C64 66 76 66 82 73M70 59V81"
      stroke="#78232A"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
    <circle cx="70" cy="70" r="4" fill="#AB9256" />
  </svg>
);

export const TeapotFiligreeDivider: React.FC<{ className?: string; light?: boolean }> = ({
  className = '',
  light = false,
}) => {
  const lineColor = light ? 'rgba(243, 235, 215, 0.35)' : 'rgba(171, 146, 86, 0.5)';
  const strokeColor = light ? '#F3EBD7' : '#AB9256';
  const accentColor = light ? '#D9B4A2' : '#78232A';

  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 max-w-[200px]" style={{ backgroundColor: lineColor }} />
      <svg width="72" height="24" viewBox="0 0 72 24" fill="none">
        <path d="M10 12C17 7 24 8 28 12C24 16 17 17 10 12Z" stroke={strokeColor} strokeWidth="1" />
        <path d="M62 12C55 7 48 8 44 12C48 16 55 17 62 12Z" stroke={strokeColor} strokeWidth="1" />
        <circle cx="36" cy="12" r="5" stroke={strokeColor} strokeWidth="1" />
        <circle cx="36" cy="12" r="2" fill={accentColor} />
        <path d="M2 12H8M64 12H70" stroke={strokeColor} strokeWidth="0.9" />
      </svg>
      <div className="h-px flex-1 max-w-[200px]" style={{ backgroundColor: lineColor }} />
    </div>
  );
};
