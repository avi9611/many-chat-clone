// LogoSmall.tsx
import * as React from "react";

const LogoSmall: React.FC = () => (
  <div className="flex items-center gap-2">
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Autogram Logo"
    >
      <circle cx="16" cy="16" r="16" fill="#768BDD" />
      {/* Removed problematic <text> element */}
      <rect x="10" y="10" width="12" height="12" rx="6" fill="#fff" opacity="0.7"/>
    </svg>
    <span className="text-xl font-bold text-white tracking-wide select-none">
      Autogram
    </span>
  </div>
);

export default LogoSmall;