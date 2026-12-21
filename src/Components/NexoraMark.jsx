import React, { useId } from "react";

const NexoraMark = ({ className = "" }) => {
  const gradientId = `nexoraMark-${useId().replace(/:/g, "")}`;

  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="16"
          y1="14"
          x2="50"
          y2="52"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#67E8F9" />
          <stop offset="0.52" stopColor="#14B8A6" />
          <stop offset="1" stopColor="#0F766E" />
        </linearGradient>
      </defs>
      <path
        d="M15 49V15h10.4l15.2 20.4V15H51v34h-10.4L25.4 28.6V49H15Z"
        fill={`url(#${gradientId})`}
      />
      <path
        d="M18 53.5h28"
        stroke="#0B1220"
        strokeOpacity="0.16"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="50" cy="14" r="4.5" fill="#67E8F9" />
      <circle cx="14" cy="50" r="3.5" fill="#14B8A6" />
    </svg>
  );
};

export default NexoraMark;
