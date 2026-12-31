import React from 'react';

interface OrnamentProps {
  className?: string;
}

interface CrestProps extends OrnamentProps {
  firstInitial: string;
  secondInitial: string;
  year: string;
}

export const FineDivider: React.FC<OrnamentProps> = ({ className = '' }) => (
  <div className={`fine-divider ${className}`} aria-hidden="true">
    <span className="fine-divider__line" />
    <svg className="fine-divider__diamond" viewBox="0 0 24 12" fill="none">
      <path d="M12 1L17 6L12 11L7 6L12 1Z" stroke="currentColor" strokeWidth="1" />
      <circle cx="12" cy="6" r="1.4" fill="currentColor" />
    </svg>
    <span className="fine-divider__line" />
  </div>
);

export const BotanicalSprig: React.FC<OrnamentProps> = ({ className = '' }) => (
  <svg
    className={`botanical-sprig ${className}`}
    viewBox="0 0 180 56"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M8 38C46 24 106 16 170 28"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeLinecap="round"
    />
    <path
      d="M36 28C32 16 40 9 49 12C48 21 43 26 36 28Z"
      stroke="currentColor"
      strokeWidth="0.85"
      fill="currentColor"
      fillOpacity="0.08"
    />
    <path
      d="M64 23C60 11 69 5 78 9C76 18 71 22 64 23Z"
      stroke="currentColor"
      strokeWidth="0.85"
      fill="currentColor"
      fillOpacity="0.08"
    />
    <path
      d="M96 20C95 9 104 4 113 9C109 17 103 20 96 20Z"
      stroke="currentColor"
      strokeWidth="0.85"
      fill="currentColor"
      fillOpacity="0.08"
    />
    <path
      d="M128 21C130 10 139 7 146 13C141 20 135 22 128 21Z"
      stroke="currentColor"
      strokeWidth="0.85"
      fill="currentColor"
      fillOpacity="0.08"
    />
    <path
      d="M52 26C54 37 64 43 72 37C67 29 60 25 52 26Z"
      stroke="currentColor"
      strokeWidth="0.85"
      fill="currentColor"
      fillOpacity="0.06"
    />
    <path
      d="M84 22C86 34 96 41 105 35C100 26 92 22 84 22Z"
      stroke="currentColor"
      strokeWidth="0.85"
      fill="currentColor"
      fillOpacity="0.06"
    />
    <path
      d="M116 21C117 33 127 40 136 35C131 26 124 22 116 21Z"
      stroke="currentColor"
      strokeWidth="0.85"
      fill="currentColor"
      fillOpacity="0.06"
    />
    <circle cx="171" cy="28" r="2.2" fill="currentColor" opacity="0.6" />
    <circle cx="152" cy="18" r="1.4" fill="currentColor" opacity="0.5" />
    <circle cx="147" cy="34" r="1.4" fill="currentColor" opacity="0.45" />
  </svg>
);

export const MonogramCrest: React.FC<CrestProps> = ({
  firstInitial,
  secondInitial,
  year,
  className = '',
}) => (
  <div className={`monogram-crest ${className}`} aria-hidden="true">
    <svg className="monogram-crest__frame" viewBox="0 0 120 120" fill="none">
      <circle cx="60" cy="60" r="52" stroke="currentColor" strokeWidth="0.8" opacity="0.7" />
      <circle
        cx="60"
        cy="60"
        r="46"
        stroke="currentColor"
        strokeWidth="0.6"
        strokeDasharray="2 3"
        opacity="0.55"
      />
      <path d="M24 60C24 41 34 26 48 18" stroke="currentColor" strokeWidth="0.7" opacity="0.45" />
      <path d="M96 60C96 41 86 26 72 18" stroke="currentColor" strokeWidth="0.7" opacity="0.45" />
      <path d="M24 60C24 79 34 94 48 102" stroke="currentColor" strokeWidth="0.7" opacity="0.45" />
      <path d="M96 60C96 79 86 94 72 102" stroke="currentColor" strokeWidth="0.7" opacity="0.45" />
      <circle cx="60" cy="8" r="2" fill="currentColor" opacity="0.7" />
      <circle cx="60" cy="112" r="2" fill="currentColor" opacity="0.7" />
    </svg>
    <div className="monogram-crest__letters">
      {firstInitial && (
        <>
          <span>{firstInitial}</span>
          <span className="monogram-crest__amp">&amp;</span>
        </>
      )}
      <span>{secondInitial}</span>
    </div>
    <span className="monogram-crest__year">{year}</span>
  </div>
);

interface WaxSealProps {
  firstInitial: string;
  secondInitial: string;
}

export const WaxSealArt: React.FC<WaxSealProps> = ({ firstInitial, secondInitial }) => (
  <svg className="wax-seal__svg" viewBox="0 0 120 120" aria-hidden="true">
    <defs>
      <radialGradient id="waxBodyGrad" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="var(--wax-highlight)" />
        <stop offset="48%" stopColor="var(--wax-base)" />
        <stop offset="100%" stopColor="var(--wax-shadow)" />
      </radialGradient>
      <radialGradient id="waxInnerGrad" cx="65%" cy="70%" r="65%">
        <stop offset="0%" stopColor="var(--wax-highlight)" stopOpacity="0.45" />
        <stop offset="100%" stopColor="var(--wax-shadow)" stopOpacity="0.65" />
      </radialGradient>
    </defs>
    <path
      d="M60 6C71 5 80 12 89 16C98 20 107 28 110 38C113 48 116 58 112 69C109 80 106 91 97 98C88 106 76 109 65 112C54 115 41 114 31 107C21 100 12 91 9 79C6 67 6 54 10 42C14 30 22 20 33 14C42 9 50 7 60 6Z"
      fill="url(#waxBodyGrad)"
    />
    <circle
      cx="60"
      cy="60"
      r="41"
      fill="url(#waxInnerGrad)"
      stroke="var(--wax-rim)"
      strokeWidth="1.2"
      strokeOpacity="0.55"
    />
    <circle
      cx="60"
      cy="60"
      r="35"
      fill="none"
      stroke="var(--wax-emboss)"
      strokeWidth="0.9"
      strokeOpacity="0.4"
    />
    <text
      x="60"
      y="64"
      textAnchor="middle"
      dominantBaseline="middle"
      className="wax-seal__initials"
    >
      {firstInitial ? `${firstInitial}·${secondInitial}` : secondInitial}
    </text>
  </svg>
);

export const CornerFiligree: React.FC<OrnamentProps> = ({ className = '' }) => (
  <svg className={`corner-filigree ${className}`} viewBox="0 0 42 42" fill="none" aria-hidden="true">
    <path d="M2 40V14C2 7.37258 7.37258 2 14 2H40" stroke="currentColor" strokeWidth="0.9" />
    <path d="M7 40V16C7 11.0294 11.0294 7 16 7H40" stroke="currentColor" strokeWidth="0.5" opacity="0.65" />
    <circle cx="10" cy="10" r="1.4" fill="currentColor" opacity="0.7" />
  </svg>
);
