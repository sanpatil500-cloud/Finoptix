import React from 'react';

export const LogoIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} viewBox="0 0 234 200" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Finoptix Logo">
    <defs>
      <linearGradient id="grad-f" x1="130" y1="40" x2="130" y2="162" gradientUnits="userSpaceOnUse">
        <stop stopColor="#49C694"/>
        <stop offset="1" stopColor="#28448A"/>
      </linearGradient>
      <linearGradient id="grad-swoosh" x1="84" y1="162" x2="208" y2="52" gradientUnits="userSpaceOnUse">
        <stop stopColor="#28448A"/>
        <stop offset="1" stopColor="#49C694"/>
      </linearGradient>
    </defs>
    <path d="M84 162 C 110 185, 170 120, 200 62 L 214 65 L 195 45 L 200 62 L 210 52" stroke="url(#grad-swoosh)" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    <path d="M80 94 a 8 8 0 1 1 0.001 -16 a 8 8 0 0 1 -0.001 16 zm0 24 a 8 8 0 1 1 0.001 -16 a 8 8 0 0 1 -0.001 16 zm0 24 a 8 8 0 1 1 0.001 -16 a 8 8 0 0 1 -0.001 16 z" fill="#28448A"/>
    <path fillRule="evenodd" clipRule="evenodd" d="M110 40 H 200 L 190 64 H 134 L 144 94 H 190 L 180 118 H 134 L 120 162 H 88 L 110 40 Z M 115 76 a 10 10 0 1 0 0 20 a 10 10 0 0 0 0-20z M 115 106 a 10 10 0 1 0 0 20 a 10 10 0 0 0 0-20z M 115 136 a 10 10 0 1 0 0 20 a 10 10 0 0 0 0-20z" fill="url(#grad-f)"/>
    <g transform="translate(18, 0)">
      <path d="M150 142 H 175 M150 152 H 175 M162.5 132 V 172" stroke="#28448A" strokeWidth="10" strokeLinecap="round" fill="none"/>
    </g>
  </svg>
);


export const SipIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
  </svg>
);

export const InflationIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
  </svg>
);

export const CompoundInterestIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 8l3 5m0 0l3-5m-3 5v4m0 0H9m3 0h3m-3-5a2 2 0 100-4 2 2 0 000 4z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12a7 7 0 1114 0 7 7 0 01-14 0z" />
    </svg>
);


export const LoanEmiIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
    </svg>
);

export const RetirementIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);


export const HistoryIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export const SunIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
);

export const MoonIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
);