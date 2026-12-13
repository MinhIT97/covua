import React from "react";

interface BrandLogoMarkProps {
  className?: string;
}

export const BrandLogoMark: React.FC<BrandLogoMarkProps> = ({
  className = "h-9 w-9",
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="navLogoBg"
          x1="0"
          y1="0"
          x2="512"
          y2="512"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#24292C" />
          <stop offset="100%" stopColor="#141618" />
        </linearGradient>
        <linearGradient
          id="navLogoGold"
          x1="160"
          y1="72"
          x2="352"
          y2="430"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#E5CE9E" />
          <stop offset="50%" stopColor="#C6A56B" />
          <stop offset="100%" stopColor="#9A7942" />
        </linearGradient>
      </defs>

      <rect
        x="16"
        y="16"
        width="480"
        height="480"
        rx="92"
        fill="url(#navLogoBg)"
        stroke="#C6A56B"
        strokeOpacity="0.6"
        strokeWidth="14"
      />
      <rect
        x="42"
        y="42"
        width="428"
        height="428"
        rx="72"
        stroke="#F2EBDD"
        strokeOpacity="0.08"
        strokeWidth="4"
      />

      <g opacity="0.35">
        <rect x="128" y="392" width="64" height="28" rx="4" fill="#B58B62" />
        <rect x="192" y="392" width="64" height="28" rx="4" fill="#2C3135" />
        <rect x="256" y="392" width="64" height="28" rx="4" fill="#B58B62" />
        <rect x="320" y="392" width="64" height="28" rx="4" fill="#2C3135" />
      </g>

      <rect x="242" y="74" width="28" height="74" rx="5" fill="#F2EBDD" />
      <rect x="219" y="95" width="74" height="26" rx="5" fill="#F2EBDD" />
      <path
        d="M196 184C196 154 222 138 256 138C290 138 316 154 316 184L300 226H212L196 184Z"
        fill="url(#navLogoGold)"
      />
      <rect x="200" y="224" width="112" height="18" rx="9" fill="#F2EBDD" />
      <path
        d="M218 242H294L312 332H200L218 242Z"
        fill="url(#navLogoGold)"
      />
      <rect
        x="174"
        y="330"
        width="164"
        height="24"
        rx="10"
        fill="url(#navLogoGold)"
      />
      <rect x="154" y="356" width="204" height="28" rx="9" fill="#F2EBDD" />
    </svg>
  );
};
