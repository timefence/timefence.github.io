import React from 'react';

interface TimeFenceLogoProps {
  className?: string;
}

export const TimeFenceLogo: React.FC<TimeFenceLogoProps> = ({ className = 'w-7 h-7' }) => {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 2.5L27 6.8V15.4C27 22.3 22.2 27.6 16 29.8C9.8 27.6 5 22.3 5 15.4V6.8L16 2.5Z"
        fill="#2563EB"
        stroke="#3B82F6"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle
        cx="16"
        cy="15.5"
        r="6.25"
        stroke="#F8FAFC"
        strokeWidth="1.75"
      />
      <path
        d="M16 11.75V15.5L18.75 17.25"
        stroke="#F8FAFC"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
