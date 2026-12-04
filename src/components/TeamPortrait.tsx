import React from 'react';
import { TeamMember } from '../data/siteData';

interface TeamPortraitProps {
  member: TeamMember;
}

export const TeamPortrait: React.FC<TeamPortraitProps> = ({ member }) => {
  return (
    <div
      className="relative w-full h-full bg-[#0A0A0A] overflow-hidden select-none grayscale group-hover:grayscale-0 transition-all duration-500"
      role="img"
      aria-label={`Editorial emblem for ${member.name}, ${member.role}`}
    >
      <svg
        viewBox="0 0 400 400"
        className="w-full h-full block"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id={`glow-${member.id}`} cx="50%" cy="38%" r="65%">
            <stop offset="0%" stopColor="var(--theme-accent)" stopOpacity="0.34" />
            <stop offset="58%" stopColor="var(--theme-glow-mid)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#080808" stopOpacity="1" />
          </radialGradient>
          <pattern id={`grid-${member.id}`} width="40" height="40" patternUnits="userSpaceOnUse">
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="var(--theme-on-dark)"
              strokeOpacity="0.06"
              strokeWidth="1"
            />
          </pattern>
        </defs>

        <rect width="400" height="400" fill="#090909" />
        <rect width="400" height="400" fill={`url(#glow-${member.id})`} />
        <rect width="400" height="400" fill={`url(#grid-${member.id})`} />

        {member.variant === 'arch' && (
          <g>
            <path d="M 76 400 L 76 190 A 124 124 0 0 1 324 190 L 324 400 Z" fill="#131210" stroke="var(--theme-accent)" strokeWidth="2" />
            <circle cx="200" cy="148" r="54" fill="var(--theme-on-dark)" />
            <path d="M 110 380 C 122 274 278 274 290 380 Z" fill="#0D0D0D" stroke="var(--theme-accent)" strokeWidth="1.75" />
            <circle cx="200" cy="148" r="88" fill="none" stroke="var(--theme-on-dark)" strokeOpacity="0.22" strokeDasharray="3 6" />
          </g>
        )}

        {member.variant === 'grid' && (
          <g>
            <rect x="66" y="66" width="268" height="268" fill="#131210" stroke="var(--theme-accent)" strokeWidth="2" />
            <line x1="200" y1="66" x2="200" y2="334" stroke="var(--theme-on-dark)" strokeOpacity="0.14" />
            <line x1="66" y1="200" x2="334" y2="200" stroke="var(--theme-on-dark)" strokeOpacity="0.14" />
            <circle cx="200" cy="150" r="52" fill="var(--theme-on-dark)" />
            <path d="M 116 334 C 126 248 274 248 284 334 Z" fill="var(--theme-accent)" fillOpacity="0.82" />
          </g>
        )}

        {member.variant === 'orbit' && (
          <g>
            <circle cx="200" cy="200" r="140" fill="#121110" stroke="var(--theme-on-dark)" strokeOpacity="0.22" strokeWidth="1.5" />
            <ellipse cx="200" cy="200" rx="156" ry="58" transform="rotate(-24 200 200)" fill="none" stroke="var(--theme-accent)" strokeWidth="2" />
            <circle cx="200" cy="150" r="52" fill="var(--theme-on-dark)" />
            <path d="M 114 372 C 124 260 276 260 286 372 Z" fill="#0D0D0D" stroke="var(--theme-on-dark)" strokeOpacity="0.45" strokeWidth="1.75" />
          </g>
        )}

        {member.variant === 'prism' && (
          <g>
            <polygon points="200,48 346,340 54,340" fill="#131210" stroke="var(--theme-accent)" strokeWidth="2" />
            <circle cx="200" cy="158" r="50" fill="var(--theme-on-dark)" />
            <path d="M 118 340 C 128 254 272 254 282 340 Z" fill="#0D0D0D" stroke="var(--theme-accent)" strokeWidth="1.75" />
          </g>
        )}

        <text
          x="26"
          y="40"
          fill="var(--theme-accent)"
          fontSize="13"
          fontFamily="'Geist Mono', monospace"
          fontWeight="700"
          letterSpacing="2"
        >
          {member.monogram}
        </text>
        <text
          x="374"
          y="376"
          textAnchor="end"
          fill="var(--theme-on-dark)"
          fillOpacity="0.7"
          fontSize="11"
          fontFamily="'Geist Mono', monospace"
          letterSpacing="1.5"
        >
          {member.discipline.toUpperCase()}
        </text>
      </svg>
    </div>
  );
};
