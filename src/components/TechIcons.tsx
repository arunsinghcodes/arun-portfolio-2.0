import React from "react";
import Image from "next/image";

export function TechLogo({
  name,
  className = "h-9 w-9",
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    case "react":
      return (
        <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
          <circle cx="18" cy="18" r="3" fill="#0891B2" />
          <ellipse cx="18" cy="18" rx="14" ry="5.4" stroke="#06B6D4" strokeWidth="1.8" />
          <ellipse
            cx="18"
            cy="18"
            rx="14"
            ry="5.4"
            transform="rotate(60 18 18)"
            stroke="#06B6D4"
            strokeWidth="1.8"
          />
          <ellipse
            cx="18"
            cy="18"
            rx="14"
            ry="5.4"
            transform="rotate(120 18 18)"
            stroke="#06B6D4"
            strokeWidth="1.8"
          />
        </svg>
      );

    case "nextjs":
      return (
        <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
          <circle cx="18" cy="18" r="14.5" fill="#181512" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
          <path
            d="M12.5 24V12L25.2 27.8"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M23.2 12V19.5" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );

    case "typescript":
      return (
        <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="3" width="30" height="30" rx="5.5" fill="#3178C6" />
          <path
            d="M11 19.2H18.5M14.75 19.2V28.5"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="square"
          />
          <path
            d="M27.2 20.1C26.4 19.3 25.2 18.9 23.9 18.9C21.9 18.9 20.6 19.9 20.6 21.5C20.6 23.1 21.8 23.8 24.1 24.4C26.1 24.9 27.5 25.5 27.5 27.2C27.5 28.9 26 29.9 23.8 29.9C22.2 29.9 20.9 29.4 20 28.5"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "javascript":
      return (
        <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="3" width="30" height="30" rx="5.5" fill="#F7DF1E" />
          <path
            d="M17.2 18.5V26.4C17.2 28.4 16 29.6 14 29.6C12.6 29.6 11.6 28.9 11 27.9"
            stroke="#1F1916"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M27.4 19.8C26.6 19 25.5 18.6 24.2 18.6C22.3 18.6 21 19.6 21 21.1C21 22.6 22.2 23.3 24.4 23.9C26.3 24.4 27.7 25 27.7 26.8C27.7 28.5 26.2 29.6 24 29.6C22.4 29.6 21.1 29 20.2 28"
            stroke="#1F1916"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        </svg>
      );

    case "redux":
      return (
        <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
          <path
            d="M22.8 25.2C26.8 23.2 28.6 18.8 27 14.8C25.8 11.7 22.6 9.8 19.2 10.1"
            stroke="#764ABC"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M12.2 11.8C8.8 14.3 7.8 19 10.1 22.8C11.9 25.7 15.3 27.1 18.6 26.3"
            stroke="#764ABC"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M13.8 23C16.5 26.2 21.4 27 24.8 24.6C27.2 22.8 28.3 19.6 27.3 16.7"
            stroke="#5B21B6"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="18.6" cy="12.5" r="2.4" fill="#764ABC" />
          <circle cx="12.4" cy="23.1" r="2.4" fill="#764ABC" />
          <circle cx="24.2" cy="23.1" r="2.4" fill="#764ABC" />
        </svg>
      );

    case "tailwind":
      return (
        <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
          <path
            d="M18 10.2C14 10.2 11.5 12.2 10.5 16.2C12 14.2 13.7 13.5 15.7 14C16.8 14.3 17.6 15.1 18.5 16C19.9 17.4 21.6 19 25 19C29 19 31.5 17 32.5 13C31 15 29.3 15.7 27.3 15.2C26.2 14.9 25.4 14.1 24.5 13.2C23.1 11.8 21.4 10.2 18 10.2ZM10.5 19.2C6.5 19.2 4 21.2 3 25.2C4.5 23.2 6.2 22.5 8.2 23C9.3 23.3 10.1 24.1 11 25C12.4 26.4 14.1 28 17.5 28C21.5 28 24 26 25 22C23.5 24 21.8 24.7 19.8 24.2C18.7 23.9 17.9 23.1 17 22.2C15.6 20.8 13.9 19.2 10.5 19.2Z"
            fill="#0EA5E9"
          />
        </svg>
      );

    case "nodejs":
      return (
        <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
          <path
            d="M18 3.5L30.5 10.7V25.3L18 32.5L5.5 25.3V10.7L18 3.5Z"
            fill="#3B4D36"
            stroke="#68A063"
            strokeWidth="2.1"
          />
          <text
            x="18"
            y="21.5"
            textAnchor="middle"
            fill="#A3E635"
            fontSize="10"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            JS
          </text>
        </svg>
      );

    case "nestjs":
      return (
        <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
          <path
            d="M27.5 9.2C25.2 6.2 21.5 4.5 17.5 4.8C11.4 5.2 6.5 10.4 6.5 16.8C6.5 21.4 9 25.2 12.8 27.2L11.2 31.2C14.8 30.8 18.2 29.2 20.8 26.8C22 25.7 23 24.3 23.8 22.8C20.2 24.4 16.1 23.7 13.8 20.9C11.6 18.2 11.7 14.3 14.1 11.8C16.2 9.6 19.5 9.1 22.2 10.5C21.2 12.1 21.4 14.3 22.8 15.6C24.2 16.9 26.4 17 28 15.8C29.4 13.7 29.2 11.2 27.5 9.2Z"
            fill="#E0234E"
          />
          <path
            d="M21 17.8C19.5 19.6 16.8 19.9 15 18.5C13.6 17.4 13.3 15.4 14.2 13.9"
            stroke="#FFFDF9"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case "express":
      return (
        <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
          <text
            x="18"
            y="24"
            textAnchor="middle"
            fill="var(--icon-ink)"
            fontSize="18"
            fontWeight="500"
            letterSpacing="-1"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            ex
          </text>
        </svg>
      );

    case "api":
      return (
        <svg viewBox="0 0 56 32" className={className} fill="none" aria-hidden="true">
          <text
            x="28"
            y="21"
            textAnchor="middle"
            fill="var(--icon-ink)"
            fontSize="14.5"
            fontWeight="600"
            letterSpacing="0.5"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            {`{ API }`}
          </text>
        </svg>
      );

    case "aws":
      return (
        <svg viewBox="0 0 44 36" className={className} fill="none" aria-hidden="true">
          <text
            x="22"
            y="18"
            textAnchor="middle"
            fill="var(--icon-ink)"
            fontSize="15"
            fontWeight="800"
            letterSpacing="-0.5"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            aws
          </text>
          <path
            d="M8.5 23.2C15.5 28.2 28.5 28.2 35.5 22.8"
            stroke="#FF9900"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M32.5 21L36.5 22.2L34.7 26"
            stroke="#FF9900"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "docker":
      return (
        <svg viewBox="0 0 38 36" className={className} fill="none" aria-hidden="true">
          <path
            d="M4.5 19.5H30.2C31.5 19.5 32.8 18.2 33.4 16.8C34.5 17.5 35.5 18.8 34.8 20.6C33.8 23.2 30.8 28.5 19.5 28.5C10.2 28.5 5.2 24.4 4.5 19.5Z"
            fill="#1D9BF0"
          />
          <circle cx="25.5" cy="22.8" r="1.1" fill="#FFFDF9" />
          <rect x="7" y="14.5" width="4.2" height="3.8" rx="0.6" fill="#2496ED" />
          <rect x="12.2" y="14.5" width="4.2" height="3.8" rx="0.6" fill="#0EA5E9" />
          <rect x="17.4" y="14.5" width="4.2" height="3.8" rx="0.6" fill="#2496ED" />
          <rect x="22.6" y="14.5" width="4.2" height="3.8" rx="0.6" fill="#0EA5E9" />
          <rect x="12.2" y="9.8" width="4.2" height="3.8" rx="0.6" fill="#2496ED" />
          <rect x="17.4" y="9.8" width="4.2" height="3.8" rx="0.6" fill="#0EA5E9" />
          <rect x="17.4" y="5.1" width="4.2" height="3.8" rx="0.6" fill="#38BDF8" />
        </svg>
      );

    case "kubernetes":
      return (
        <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
          <path
            d="M18 3.5L29.5 9.2L32.2 21.8L24.2 31.5H11.8L3.8 21.8L6.5 9.2L18 3.5Z"
            fill="#326CE5"
          />
          <circle cx="18" cy="18.5" r="5.5" stroke="#FFFFFF" strokeWidth="1.8" />
          <circle cx="18" cy="18.5" r="1.8" fill="#FFFFFF" />
          <path
            d="M18 9V13M18 24V28M9.5 14L13 16M23 21L26.5 23M26.5 14L23 16M13 21L9.5 23"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );

    case "terraform":
      return (
        <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
          <polygon points="7,6 15,10.6 15,19.8 7,15.2" fill="#7B42BC" />
          <polygon points="16.5,11.5 24.5,16.1 24.5,25.3 16.5,20.7" fill="#7B42BC" />
          <polygon points="16.5,22.2 24.5,26.8 24.5,35 16.5,30.4" fill="#5C4EE5" />
          <polygon points="26,16 34,11.4 34,20.6 26,25.2" fill="#5C4EE5" />
        </svg>
      );

    case "cicd":
      return (
        <svg viewBox="0 0 40 32" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="cicdWarmGrad" x1="4" y1="8" x2="36" y2="24" gradientUnits="userSpaceOnUse">
              <stop stopColor="#0284C7" />
              <stop offset="1" stopColor="#A4632D" />
            </linearGradient>
          </defs>
          <path
            d="M12.5 10C8.8 10 6 12.7 6 16C6 19.3 8.8 22 12.5 22C16.8 22 19.5 16 19.5 16C19.5 16 22.2 10 26.5 10C30.2 10 33 12.7 33 16C33 19.3 30.2 22 26.5 22C22.2 22 19.5 16 19.5 16"
            stroke="url(#cicdWarmGrad)"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M18.2 13.5L21.5 16L18.2 18.5"
            stroke="#0284C7"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "postgres":
      return (
        <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
          <path
            d="M24.2 6.8C22 5.4 19.3 5.5 17.5 6.8C15.7 5.5 13 5.4 10.8 6.8C7.6 8.8 6.2 13 7.5 16.8C8.5 19.8 11.2 21.6 13.4 22.1L13.7 28.4C13.8 29.7 15 30.6 16.2 30.3C17.2 30.1 17.8 29.1 17.8 28V23.5C18.3 23.5 18.8 23.5 19.3 23.4V27.6C19.3 28.9 20.4 29.8 21.6 29.5C22.7 29.2 23.4 28.2 23.4 27V21.7C25.8 20.7 27.6 18.3 28.1 15.5C28.8 12.1 27.2 8.7 24.2 6.8Z"
            fill="#336791"
            stroke="#1E3A5F"
            strokeWidth="1.2"
          />
          <path
            d="M11 11.5C9.5 12.8 9.2 15.2 10.4 16.8M24 11.5C25.5 12.8 25.8 15.2 24.6 16.8"
            stroke="#DBEAFE"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <circle cx="14.5" cy="12.2" r="1.15" fill="#FFFFFF" />
          <circle cx="20.5" cy="12.2" r="1.15" fill="#FFFFFF" />
        </svg>
      );

    case "mongodb":
      return (
        <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
          <path
            d="M18 4.2C18 4.2 26.2 11.2 26.2 19.4C26.2 25.4 22.4 29.4 18 31.2C13.6 29.4 9.8 25.4 9.8 19.4C9.8 11.2 18 4.2 18 4.2Z"
            fill="#3F9142"
          />
          <path
            d="M18 4.2C18 4.2 26.2 11.2 26.2 19.4C26.2 25.4 22.4 29.4 18 31.2V4.2Z"
            fill="#57B859"
          />
          <path d="M18 11V33" stroke="#ECFDF5" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case "sql":
      return (
        <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
          <ellipse cx="18" cy="9.5" rx="10" ry="3.6" stroke="var(--icon-ink)" strokeWidth="1.7" />
          <path d="M8 9.5V26.5C8 28.5 12.5 30.1 18 30.1C23.5 30.1 28 28.5 28 26.5V9.5" stroke="var(--icon-ink)" strokeWidth="1.7" />
          <path d="M8 15.2C8 17.2 12.5 18.8 18 18.8C23.5 18.8 28 17.2 28 15.2" stroke="var(--icon-ink)" strokeWidth="1.7" />
          <path d="M8 20.9C8 22.9 12.5 24.5 18 24.5C23.5 24.5 28 22.9 28 20.9" stroke="var(--icon-ink)" strokeWidth="1.7" />
        </svg>
      );

    case "gemini":
      return (
        <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="geminiWarmGrad" x1="5" y1="5" x2="31" y2="31" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="48%" stopColor="#9333EA" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          <path
            d="M18 3.5C19.6 11.7 24.3 16.4 32.5 18C24.3 19.6 19.6 24.3 18 32.5C16.4 24.3 11.7 19.6 3.5 18C11.7 16.4 16.4 11.7 18 3.5Z"
            fill="url(#geminiWarmGrad)"
          />
        </svg>
      );

    case "openai":
      return (
        <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
          <g stroke="var(--icon-ink)" strokeWidth="1.8" strokeLinejoin="round">
            <path d="M18 5.2L23.2 8.2V14.2L18 17.2L12.8 14.2V8.2L18 5.2Z" />
            <path d="M23.2 8.2L28.4 11.2V17.2L23.2 20.2L18 17.2V11.2L23.2 8.2Z" />
            <path d="M28.4 17.2V23.2L23.2 26.2L18 23.2V17.2L23.2 14.2L28.4 17.2Z" />
            <path d="M18 23.2L23.2 26.2L18 29.2L12.8 26.2V20.2L18 17.2V23.2Z" />
            <path d="M12.8 26.2L7.6 23.2V17.2L12.8 14.2L18 17.2V23.2L12.8 26.2Z" />
            <path d="M7.6 17.2V11.2L12.8 8.2L18 11.2V17.2L12.8 20.2L7.6 17.2Z" />
          </g>
        </svg>
      );

    case "antigravity":
      return (
        <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="agWarmGrad" x1="6" y1="6" x2="30" y2="30" gradientUnits="userSpaceOnUse">
              <stop stopColor="#C27838" />
              <stop offset="1" stopColor="#7C3AED" />
            </linearGradient>
          </defs>
          <path d="M18 5.5L30 11.8L18 18.1L6 11.8L18 5.5Z" fill="url(#agWarmGrad)" />
          <path d="M6 17.5L18 23.8L30 17.5" stroke="#A4632D" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 23.2L18 29.5L30 23.2" stroke="#6D28D9" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "copilot":
      return (
        <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
          <path
            d="M10.5 13.5C10.5 9.6 13.8 7 18 7C22.2 7 25.5 9.6 25.5 13.5V16.5C27.4 17 29 18.5 29 20.8C29 23.6 26.5 26 22.8 26.8C21.3 27.6 19.7 28 18 28C16.3 28 14.7 27.6 13.2 26.8C9.5 26 7 23.6 7 20.8C7 18.5 8.6 17 10.5 16.5V13.5Z"
            fill="var(--icon-ink)"
          />
          <rect x="11.2" y="13.8" width="5.6" height="4.8" rx="1.8" fill="var(--bg-canvas)" />
          <rect x="19.2" y="13.8" width="5.6" height="4.8" rx="1.8" fill="var(--bg-canvas)" />
          <path d="M15.2 22.5H20.8" stroke="var(--bg-canvas)" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case "vscode":
      return (
        <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
          <path
            d="M25.8 5.2L13.5 16.5L8.2 12.4L5.5 13.8V22.2L8.2 23.6L13.5 19.5L25.8 30.8L30.5 28.5V7.5L25.8 5.2ZM25.5 12.6V23.4L18.2 18L25.5 12.6Z"
            fill="#007ACC"
          />
          <path d="M25.8 5.2L30.5 7.5V28.5L25.8 30.8V5.2Z" fill="#2563EB" fillOpacity="0.9" />
        </svg>
      );

    case "jest":
      return (
        <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
          <path
            d="M11 8.5L15.5 14L20.5 8.5L24.5 14.5L22.5 23.5C21.2 26.8 14.8 27.2 12.5 24L9.5 15.5L11 8.5Z"
            fill="#C21325"
            stroke="#991B1B"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <circle cx="10.8" cy="7.5" r="2.2" fill="#E11D48" />
          <circle cx="20.5" cy="7.2" r="2.2" fill="#E11D48" />
          <circle cx="26.2" cy="13.5" r="2.2" fill="#E11D48" />
        </svg>
      );

    case "okta":
      return (
        <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
          <g stroke="var(--icon-ink)" strokeWidth="2.1" strokeLinecap="round">
            {Array.from({ length: 12 }, (_, idx) => {
              const angle = (idx * 30 * Math.PI) / 180;
              const x1 = (18 + Math.cos(angle) * 6.8).toFixed(2);
              const y1 = (18 + Math.sin(angle) * 6.8).toFixed(2);
              const x2 = (18 + Math.cos(angle) * 12.5).toFixed(2);
              const y2 = (18 + Math.sin(angle) * 12.5).toFixed(2);
              return <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} />;
            })}
          </g>
        </svg>
      );

    case "github":
      return (
        <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M18 4.5C10.5 4.5 4.5 10.5 4.5 18C4.5 24 8.4 29 13.7 30.8C14.4 30.9 14.6 30.5 14.6 30.1V27.5C10.9 28.3 10.1 25.9 10.1 25.9C9.5 24.3 8.6 23.9 8.6 23.9C7.4 23.1 8.7 23.1 8.7 23.1C10 23.2 10.7 24.5 10.7 24.5C11.9 26.5 13.8 25.9 14.6 25.6C14.7 24.7 15.1 24.1 15.5 23.8C12.5 23.5 9.4 22.3 9.4 17.1C9.4 15.6 9.9 14.4 10.8 13.5C10.7 13.2 10.2 11.7 10.9 9.9C10.9 9.9 12.1 9.5 14.7 11.3C15.8 11 16.9 10.8 18 10.8C19.1 10.8 20.2 11 21.3 11.3C23.9 9.5 25.1 9.9 25.1 9.9C25.8 11.7 25.3 13.2 25.2 13.5C26.1 14.4 26.6 15.6 26.6 17.1C26.6 22.3 23.5 23.5 20.5 23.8C21 24.2 21.4 25.1 21.4 26.4V30.1C21.4 30.5 21.6 30.9 22.3 30.8C27.6 29 31.5 24 31.5 18C31.5 10.5 25.5 4.5 18 4.5Z"
            fill="var(--icon-ink)"
          />
        </svg>
      );

    default:
      return null;
  }
}

export function CompanyBadge({
  type,
  size = "md",
}: {
  type: "dazn" | "dg" | "tu" | "ai" | "micro" | "collab";
  size?: "sm" | "md";
}) {
  const box = size === "sm" ? "h-10 w-10 rounded-lg" : "h-11 w-11 rounded-xl";

  if (type === "dazn") {
    return (
      <div
        className={`${box} flex shrink-0 items-center justify-center border border-[#4a3220]/30 bg-[#1c140e] p-1.5 shadow-[0_8px_18px_-6px_rgba(45,30,20,0.35)] dark:border-[#d69e66]/25`}
      >
        <Image
          src="/logos/dazn.svg"
          alt="DAZN"
          width={28}
          height={28}
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  if (type === "dg") {
    return (
      <div className="flex h-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[#fffdf9] px-2.5 shadow-[0_8px_18px_-6px_rgba(94,58,28,0.14)] dark:bg-[#241c17]">
        <Image
          src="/logos/datagrokr.svg"
          alt="DataGrokr"
          width={92}
          height={26}
          className="h-6 w-auto object-contain"
        />
      </div>
    );
  }

  if (type === "tu") {
    return (
      <div className="flex h-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[#fffdf9] px-3 shadow-[0_8px_18px_-6px_rgba(94,58,28,0.14)]">
        <Image
          src="/logos/testunity.svg"
          alt="TestUnity"
          width={126}
          height={14}
          className="h-3.5 w-auto object-contain"
        />
      </div>
    );
  }

  if (type === "ai") {
    return (
      <div
        className={`${box} flex shrink-0 items-center justify-center border border-[var(--accent-soft-border)] bg-[var(--accent-soft-bg)] text-[var(--accent-strong)]`}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M9 3h6M10 3v5.5L5.4 17.3A2 2 0 0 0 7.2 20h9.6a2 2 0 0 0 1.8-2.7L14 8.5V3" />
          <path d="M8.5 14h7" stroke="var(--accent)" />
        </svg>
      </div>
    );
  }

  if (type === "micro") {
    return (
      <div
        className={`${box} flex shrink-0 items-center justify-center border border-sky-600/25 bg-sky-50 text-sky-700 dark:border-sky-400/30 dark:bg-sky-950/35 dark:text-sky-300`}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="m12 2 9 4.5-9 4.5-9-4.5L12 2Z" />
          <path d="m3 12 9 4.5 9-4.5" />
          <path d="m3 17.5 9 4.5 9-4.5" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`${box} flex shrink-0 items-center justify-center border border-emerald-600/25 bg-emerald-50 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-950/30 dark:text-emerald-300`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M9 4v16M15 4v10" />
      </svg>
    </div>
  );
}
