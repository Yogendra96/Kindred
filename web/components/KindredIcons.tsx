import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
}

export function LeafEmblemIcon({ size = 18, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M19.5 4.5C12 4.5 5.5 9.5 5.5 16.5C5.5 17.8 5.8 18.8 6.2 19.5C7 19.8 8 20 9.5 20C16 20 19.5 14 19.5 4.5Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M4.5 19.5C8 15 11.5 11.5 16.5 8.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BriefcaseIcon({ size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="3.5"
        y="7.5"
        width="17"
        height="12"
        rx="2.5"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M9 7.5V5.5C9 4.67 9.67 4 10.5 4H13.5C14.33 4 15 4.67 15 5.5V7.5"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path d="M3.5 12.5H20.5" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.7" />
    </svg>
  );
}

export function StorefrontIcon({ size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 9.5L5.4 4.5H18.6L20 9.5C20 10.88 18.88 12 17.5 12C16.12 12 15 10.88 15 9.5C15 10.88 13.66 12 12 12C10.34 12 9 10.88 9 9.5C9 10.88 7.88 12 6.5 12C5.12 12 4 10.88 4 9.5Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M5.5 12V19.5H18.5V12"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HouseIcon({ size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 10.8L12 4L20 10.8V19C20 19.55 19.55 20 19 20H5C4.45 20 4 19.55 4 19V10.8Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path d="M9.5 20V14H14.5V20" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
    </svg>
  );
}

export function PawIcon({ size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 13.5C9.5 13.5 7 15.6 7 17.9C7 19.3 8.1 20 9.6 20C10.8 20 11.4 19.5 12 19.5C12.6 19.5 13.2 20 14.4 20C15.9 20 17 19.3 17 17.9C17 15.6 14.5 13.5 12 13.5Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <circle cx="6.2" cy="11.2" r="1.6" fill="currentColor" />
      <circle cx="9.6" cy="7.8" r="1.6" fill="currentColor" />
      <circle cx="14.4" cy="7.8" r="1.6" fill="currentColor" />
      <circle cx="17.8" cy="11.2" r="1.6" fill="currentColor" />
    </svg>
  );
}

export function GlobeIcon({ size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle
        cx="12"
        cy="12"
        r="8.5"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <ellipse cx="12" cy="12" rx="3.8" ry="8.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4 12H20" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function QrCardIcon({ size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="4"
        y="4"
        width="6.5"
        height="6.5"
        rx="1.2"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <rect
        x="13.5"
        y="4"
        width="6.5"
        height="6.5"
        rx="1.2"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <rect
        x="4"
        y="13.5"
        width="6.5"
        height="6.5"
        rx="1.2"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M14 14H16.5V16.5M19.5 14V19.5H14M17 19.5H19.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BroadcastIcon({ size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="2.2" fill="currentColor" />
      <path
        d="M8.5 15.5C6.6 13.6 6.6 10.4 8.5 8.5M15.5 8.5C17.4 10.4 17.4 13.6 15.5 15.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M5.5 18.5C2.2 15.2 2.2 8.8 5.5 5.5M18.5 5.5C21.8 8.8 21.8 15.2 18.5 18.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeOpacity="0.55"
      />
    </svg>
  );
}

export function ShieldCheckIcon({ size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3.5L5 6.5V11.8C5 16.3 7.9 19.6 12 21C16.1 19.6 19 16.3 19 11.8V6.5L12 3.5Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M9 12.2L11.2 14.4L15.4 9.8"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowUpRightIcon({ size = 16 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 17L17 7M9 7H17V15"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
