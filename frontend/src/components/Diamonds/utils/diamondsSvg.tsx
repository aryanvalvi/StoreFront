export const RoundDiamond = ({ size = 50, color = "#4a5568" }) => (
  <svg
    width={size}
    height={size}
    viewBox="-40 -40 80 80"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="0" cy="0" r="35" fill="none" stroke={color} strokeWidth="2" />
    <circle
      cx="0"
      cy="0"
      r="25"
      fill="none"
      stroke="#2d3748"
      strokeWidth="1.2"
    />
    <line x1="-25" y1="0" x2="25" y2="0" stroke="#2d3748" strokeWidth="1.2" />
    <line x1="0" y1="-25" x2="0" y2="25" stroke="#2d3748" strokeWidth="1.2" />
    <line
      x1="-18"
      y1="-18"
      x2="18"
      y2="18"
      stroke="#2d3748"
      strokeWidth="1.2"
    />
    <line
      x1="18"
      y1="-18"
      x2="-18"
      y2="18"
      stroke="#2d3748"
      strokeWidth="1.2"
    />
  </svg>
);

export const PrincessDiamond = ({ size = 50, color = "#4a5568" }) => (
  <svg
    width={size}
    height={size}
    viewBox="-40 -40 80 80"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect
      x="-32"
      y="-32"
      width="64"
      height="64"
      fill="none"
      stroke={color}
      strokeWidth="2"
    />
    <rect
      x="-22"
      y="-22"
      width="44"
      height="44"
      fill="none"
      stroke="#2d3748"
      strokeWidth="1.2"
    />
    <line
      x1="-32"
      y1="-32"
      x2="32"
      y2="32"
      stroke="#2d3748"
      strokeWidth="1.2"
    />
    <line
      x1="32"
      y1="-32"
      x2="-32"
      y2="32"
      stroke="#2d3748"
      strokeWidth="1.2"
    />
    <line x1="-32" y1="0" x2="32" y2="0" stroke="#2d3748" strokeWidth="1.2" />
    <line x1="0" y1="-32" x2="0" y2="32" stroke="#2d3748" strokeWidth="1.2" />
  </svg>
);

export const CushionDiamond = ({ size = 50, color = "#4a5568" }) => (
  <svg
    width={size}
    height={size}
    viewBox="-40 -40 80 80"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect
      x="-32"
      y="-32"
      width="64"
      height="64"
      rx="8"
      ry="8"
      fill="none"
      stroke={color}
      strokeWidth="2"
    />
    <rect
      x="-22"
      y="-22"
      width="44"
      height="44"
      rx="5"
      ry="5"
      fill="none"
      stroke="#2d3748"
      strokeWidth="1.2"
    />
    <line x1="-22" y1="0" x2="22" y2="0" stroke="#2d3748" strokeWidth="1.2" />
    <line x1="0" y1="-22" x2="0" y2="22" stroke="#2d3748" strokeWidth="1.2" />
    <path
      d="M -15,-15 L 15,15"
      stroke="#2d3748"
      strokeWidth="1.2"
      fill="none"
    />
    <path
      d="M 15,-15 L -15,15"
      stroke="#2d3748"
      strokeWidth="1.2"
      fill="none"
    />
  </svg>
);

export const EmeraldDiamond = ({ size = 50, color = "#4a5568" }) => (
  <svg
    width={size}
    height={size}
    viewBox="-40 -40 80 80"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect
      x="-28"
      y="-38"
      width="56"
      height="76"
      fill="none"
      stroke={color}
      strokeWidth="2"
    />
    <rect
      x="-20"
      y="-28"
      width="40"
      height="56"
      fill="none"
      stroke="#2d3748"
      strokeWidth="1.2"
    />
    <line
      x1="-28"
      y1="-28"
      x2="-20"
      y2="-20"
      stroke="#2d3748"
      strokeWidth="1.2"
    />
    <line
      x1="28"
      y1="-28"
      x2="20"
      y2="-20"
      stroke="#2d3748"
      strokeWidth="1.2"
    />
    <line
      x1="-28"
      y1="28"
      x2="-20"
      y2="20"
      stroke="#2d3748"
      strokeWidth="1.2"
    />
    <line x1="28" y1="28" x2="20" y2="20" stroke="#2d3748" strokeWidth="1.2" />
    <line x1="-20" y1="0" x2="20" y2="0" stroke="#2d3748" strokeWidth="1.2" />
  </svg>
);

export const OvalDiamond = ({ size = 50, color = "#4a5568" }) => (
  <svg
    width={size}
    height={size}
    viewBox="-40 -40 80 80"
    xmlns="http://www.w3.org/2000/svg"
  >
    <ellipse
      cx="0"
      cy="0"
      rx="28"
      ry="38"
      fill="none"
      stroke={color}
      strokeWidth="2"
    />
    <ellipse
      cx="0"
      cy="0"
      rx="20"
      ry="28"
      fill="none"
      stroke="#2d3748"
      strokeWidth="1.2"
    />
    <line x1="-20" y1="0" x2="20" y2="0" stroke="#2d3748" strokeWidth="1.2" />
    <line x1="0" y1="-28" x2="0" y2="28" stroke="#2d3748" strokeWidth="1.2" />
    <path
      d="M -14,-20 L 14,20"
      stroke="#2d3748"
      strokeWidth="1.2"
      fill="none"
    />
    <path
      d="M 14,-20 L -14,20"
      stroke="#2d3748"
      strokeWidth="1.2"
      fill="none"
    />
  </svg>
);

export const RadiantDiamond = ({ size = 50, color = "#4a5568" }) => (
  <svg
    width={size}
    height={size}
    viewBox="-40 -40 80 80"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M -8,-35 L 8,-35 L 32,-8 L 32,8 L 8,35 L -8,35 L -32,8 L -32,-8 Z"
      fill="none"
      stroke={color}
      strokeWidth="2"
    />
    <rect
      x="-18"
      y="-20"
      width="36"
      height="40"
      fill="none"
      stroke="#2d3748"
      strokeWidth="1.2"
    />
    <line x1="-18" y1="0" x2="18" y2="0" stroke="#2d3748" strokeWidth="1.2" />
    <line x1="0" y1="-20" x2="0" y2="20" stroke="#2d3748" strokeWidth="1.2" />
    <line
      x1="-12"
      y1="-14"
      x2="12"
      y2="14"
      stroke="#2d3748"
      strokeWidth="1.2"
    />
    <line
      x1="12"
      y1="-14"
      x2="-12"
      y2="14"
      stroke="#2d3748"
      strokeWidth="1.2"
    />
  </svg>
);

export const AsscherDiamond = ({ size = 50, color = "#4a5568" }) => (
  <svg
    width={size}
    height={size}
    viewBox="-40 -40 80 80"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M -10,-32 L 10,-32 L 32,-10 L 32,10 L 10,32 L -10,32 L -32,10 L -32,-10 Z"
      fill="none"
      stroke={color}
      strokeWidth="2"
    />
    <path
      d="M -7,-22 L 7,-22 L 22,-7 L 22,7 L 7,22 L -7,22 L -22,7 L -22,-7 Z"
      fill="none"
      stroke="#2d3748"
      strokeWidth="1.2"
    />
    <line x1="-22" y1="0" x2="22" y2="0" stroke="#2d3748" strokeWidth="1.2" />
    <line x1="0" y1="-22" x2="0" y2="22" stroke="#2d3748" strokeWidth="1.2" />
    <line
      x1="-10"
      y1="-32"
      x2="-7"
      y2="-22"
      stroke="#2d3748"
      strokeWidth="1.2"
    />
    <line x1="10" y1="-32" x2="7" y2="-22" stroke="#2d3748" strokeWidth="1.2" />
    <line x1="10" y1="32" x2="7" y2="22" stroke="#2d3748" strokeWidth="1.2" />
    <line x1="-10" y1="32" x2="-7" y2="22" stroke="#2d3748" strokeWidth="1.2" />
  </svg>
);

export const MarquiseDiamond = ({ size = 50, color = "#4a5568" }) => (
  <svg
    width={size}
    height={size}
    viewBox="-40 -40 80 80"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M 0,-38 C 18,-38 30,-20 30,0 C 30,20 18,38 0,38 C -18,38 -30,20 -30,0 C -30,-20 -18,-38 0,-38 Z"
      fill="none"
      stroke={color}
      strokeWidth="2"
    />
    <path
      d="M 0,-28 C 13,-28 22,-14 22,0 C 22,14 13,28 0,28 C -13,28 -22,14 -22,0 C -22,-14 -13,-28 0,-28 Z"
      fill="none"
      stroke="#2d3748"
      strokeWidth="1.2"
    />
    <line x1="-22" y1="0" x2="22" y2="0" stroke="#2d3748" strokeWidth="1.2" />
    <line x1="0" y1="-28" x2="0" y2="28" stroke="#2d3748" strokeWidth="1.2" />
    <path
      d="M -15,-20 L 15,20"
      stroke="#2d3748"
      strokeWidth="1.2"
      fill="none"
    />
    <path
      d="M 15,-20 L -15,20"
      stroke="#2d3748"
      strokeWidth="1.2"
      fill="none"
    />
  </svg>
);

export const HeartDiamond = ({ size = 50, color = "#4a5568" }) => (
  <svg
    width={size}
    height={size}
    viewBox="-40 -40 80 80"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M 0,32 C -8,24 -16,16 -22,8 C -26,2 -28,-4 -28,-10 C -28,-18 -24,-24 -16,-26 C -10,-27 -4,-25 0,-20 C 4,-25 10,-27 16,-26 C 24,-24 28,-18 28,-10 C 28,-4 26,2 22,8 C 16,16 8,24 0,32 Z"
      fill="none"
      stroke={color}
      strokeWidth="2"
    />
    <path
      d="M 0,22 C -6,16 -12,10 -16,4 C -19,-1 -20,-5 -20,-9 C -20,-14 -17,-18 -11,-19 C -7,-20 -3,-18 0,-14 C 3,-18 7,-20 11,-19 C 17,-18 20,-14 20,-9 C 20,-5 19,-1 16,4 C 12,10 6,16 0,22 Z"
      fill="none"
      stroke="#2d3748"
      strokeWidth="1.2"
    />
    <line x1="-16" y1="4" x2="16" y2="4" stroke="#2d3748" strokeWidth="1.2" />
    <line x1="0" y1="-14" x2="0" y2="22" stroke="#2d3748" strokeWidth="1.2" />
  </svg>
);

export const PearDiamond = ({ size = 50, color = "#4a5568" }) => (
  <svg
    width={size}
    height={size}
    viewBox="-40 -40 80 80"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M 0,-38 C 15,-38 28,-25 28,0 C 28,15 20,28 8,34 C 4,36 0,38 0,38 C 0,38 -4,36 -8,34 C -20,28 -28,15 -28,0 C -28,-25 -15,-38 0,-38 Z"
      fill="none"
      stroke={color}
      strokeWidth="2"
    />
    <path
      d="M 0,-28 C 11,-28 20,-18 20,0 C 20,11 14,20 6,25 C 3,27 0,28 0,28 C 0,28 -3,27 -6,25 C -14,20 -20,11 -20,0 C -20,-18 -11,-28 0,-28 Z"
      fill="none"
      stroke="#2d3748"
      strokeWidth="1.2"
    />
    <line x1="-20" y1="0" x2="20" y2="0" stroke="#2d3748" strokeWidth="1.2" />
    <line x1="0" y1="-28" x2="0" y2="28" stroke="#2d3748" strokeWidth="1.2" />
    <path
      d="M -14,-20 L 14,18"
      stroke="#2d3748"
      strokeWidth="1.2"
      fill="none"
    />
    <path
      d="M 14,-20 L -14,18"
      stroke="#2d3748"
      strokeWidth="1.2"
      fill="none"
    />
  </svg>
);
export const Custom = ({ size = 50, color = "#4a5568" }) => (
  <svg
    width={size}
    height={size}
    viewBox="-40 -40 80 80"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Outer Marquise Shape */}
    <path
      d="M 0,-38 
         C 18,-32 30,-10 34,0 
         C 30,10 18,32 0,38
         C -18,32 -30,10 -34,0
         C -30,-10 -18,-32 0,-38 Z"
      fill="none"
      stroke={color}
      strokeWidth="2"
    />

    {/* Inner Facet Outline */}
    <path
      d="M 0,-28 
         C 13,-23 22,-6 25,0
         C 22,6 13,23 0,28
         C -13,23 -22,6 -25,0
         C -22,-6 -13,-23 0,-28 Z"
      fill="none"
      stroke="#2d3748"
      strokeWidth="1.2"
    />

    {/* Cross Lines */}
    <line x1="-25" y1="0" x2="25" y2="0" stroke="#2d3748" strokeWidth="1.2" />
    <line x1="0" y1="-28" x2="0" y2="28" stroke="#2d3748" strokeWidth="1.2" />

    {/* Facet Diagonals */}
    <path
      d="M -18,-20 L 18,20"
      stroke="#2d3748"
      strokeWidth="1.2"
      fill="none"
    />
    <path
      d="M 18,-20 L -18,20"
      stroke="#2d3748"
      strokeWidth="1.2"
      fill="none"
    />
  </svg>
);
