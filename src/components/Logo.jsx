import React from 'react';

function Logo({ className = '', height = 40 }) {
  return (
    <svg 
      viewBox="0 0 340 110" 
      height={height} 
      className={`sonmex-logo ${className}`} 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'inline-block', verticalAlign: 'middle' }}
    >
      <defs>
        {/* Cactus green gradient */}
        <linearGradient id="cactusGrad" x1="85" y1="2" x2="85" y2="75" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00e676" />
          <stop offset="100%" stopColor="#007b4b" />
        </linearGradient>
        {/* Roof blue gradient (starts above the cactus arm at x=109, ends at start of M at x=172) */}
        <linearGradient id="roofGrad" x1="109" y1="5" x2="172" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00b0ff" />
          <stop offset="100%" stopColor="#0a3d91" />
        </linearGradient>
      </defs>

      {/* Blue Roof starting from the right arm of the cactus (x=109) to the start of M (x=172) */}
      <path 
        d="M 109,25 L 140.5,5 L 172,25" 
        stroke="url(#roofGrad)" 
        strokeWidth="6" 
        strokeLinecap="round" 
        strokeLinejoin="miter" 
        strokeMiterlimit="4"
        fill="none"
      />

      {/* Letter S (Solid Black) */}
      <text x="8" y="75" fontFamily="'Montserrat', sans-serif" fontWeight="900" fontSize="60" fill="#000000">S</text>
      
      {/* Letter O (drawn as a circle so we can position it and nest the cactus precisely, Solid Black) */}
      <circle 
        cx="85" 
        cy="53" 
        r="16.5" 
        stroke="#000000" 
        strokeWidth="11" 
        fill="none"
      />

      {/* Cactus Symbol nested inside and overlapping O */}
      {/* Trunk (down the center of O, taller - starts at y=2) */}
      <rect x="79" y="2" width="12" height="73" rx="6" fill="url(#cactusGrad)" />
      
      {/* Left Cactus Arm (overlapping/crossing left of O, taller - goes up to y=22) */}
      <path 
        d="M 85,50 H 71 C 65,50 61,46 61,40 V 22" 
        stroke="url(#cactusGrad)" 
        strokeWidth="12" 
        strokeLinecap="round" 
        fill="none"
      />
      
      {/* Right Cactus Arm (overlapping/crossing right of O, taller - goes up to y=14) */}
      <path 
        d="M 85,42 H 99 C 105,42 109,38 109,32 V 14" 
        stroke="url(#cactusGrad)" 
        strokeWidth="12" 
        strokeLinecap="round" 
        fill="none"
      />

      {/* N, M, E, X (Solid Black) */}
      <text x="118" y="75" fontFamily="'Montserrat', sans-serif" fontWeight="900" fontSize="60" fill="#000000">N</text>
      <text x="172" y="75" fontFamily="'Montserrat', sans-serif" fontWeight="900" fontSize="60" fill="#000000">M</text>
      <text x="232" y="75" fontFamily="'Montserrat', sans-serif" fontWeight="900" fontSize="60" fill="#000000">E</text>
      <text x="278" y="75" fontFamily="'Montserrat', sans-serif" fontWeight="900" fontSize="60" fill="#000000">X</text>

      {/* Subtitles: INMOBILIARIA | BIENES RAÍCES (Solid Black) */}
      <text 
        x="8" 
        y="93" 
        fontFamily="'Montserrat', sans-serif" 
        fontWeight="700" 
        fontSize="12" 
        fill="#000000" 
        letterSpacing="2.5"
      >
        INMOBILIARIA | BIENES RAÍCES
      </text>

      {/* Subtitle 2: sonora mexico (Solid Black) */}
      <text 
        x="163" 
        y="105" 
        fontFamily="'Montserrat', sans-serif" 
        fontWeight="500" 
        fontSize="10" 
        fill="#000000" 
        letterSpacing="8" 
        textAnchor="middle"
      >
        sonora mexico
      </text>
    </svg>
  );
}

export default Logo;
