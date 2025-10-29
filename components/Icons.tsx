
import React from 'react';

export const LogoIcon: React.FC = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="url(#grad1)"/>
    <path d="M2 17L12 22L22 17L12 12L2 17Z" fill="url(#grad2)"/>
    <path d="M2 7L12 12V22L2 17V7Z" fill="url(#grad3)"/>
    <path d="M22 7L12 12V22L22 17V7Z" fill="url(#grad4)"/>
    <defs>
      <linearGradient id="grad1" x1="12" y1="2" x2="12" y2="12" gradientUnits="userSpaceOnUse">
        <stop stopColor="#818CF8"/>
        <stop offset="1" stopColor="#6366F1"/>
      </linearGradient>
      <linearGradient id="grad2" x1="12" y1="12" x2="12" y2="22" gradientUnits="userSpaceOnUse">
        <stop stopColor="#38BDF8"/>
        <stop offset="1" stopColor="#0EA5E9"/>
      </linearGradient>
      <linearGradient id="grad3" x1="2" y1="12" x2="12" y2="12" gradientUnits="userSpaceOnUse">
        <stop stopColor="#A78BFA"/>
        <stop offset="1" stopColor="#8B5CF6"/>
      </linearGradient>
       <linearGradient id="grad4" x1="22" y1="12" x2="12" y2="12" gradientUnits="userSpaceOnUse">
        <stop stopColor="#22D3EE"/>
        <stop offset="1" stopColor="#06B6D4"/>
      </linearGradient>
    </defs>
  </svg>
);


export const MapIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M12 1.586l-4 4v12.828l4-4V1.586zM10 0a1 1 0 011 1v18a1 1 0 01-1.707.707l-5-5A1 1 0 014 14V5a1 1 0 01.293-.707l5-5A1 1 0 0110 0zm8.293 3.293a1 1 0 011.414 0l.001.001c.39.39.39 1.023 0 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L14 5.586l2.293-2.293z" clipRule="evenodd" />
    </svg>
);

export const BrainCircuitIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19V6.236a4.236 4.236 0 012.118-3.757l.162-.081a4.236 4.236 0 015.44 5.44l-.081.162A4.236 4.236 0 0115.764 12H5m14 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

export const SearchIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
  </svg>
);

export const DownloadIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);

export const ExternalLinkIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
        <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
        <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
    </svg>
);
