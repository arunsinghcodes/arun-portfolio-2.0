import React from "react";

export function TechLogo({ name, className = "h-7 w-7" }: { name: string; className?: string }) {
  switch (name) {
    case "react":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="2.7" fill="#61DAFB" />
          <ellipse cx="16" cy="16" rx="12" ry="4.6" stroke="#61DAFB" strokeWidth="1.6" />
          <ellipse cx="16" cy="16" rx="12" ry="4.6" transform="rotate(60 16 16)" stroke="#61DAFB" strokeWidth="1.6" />
          <ellipse cx="16" cy="16" rx="12" ry="4.6" transform="rotate(120 16 16)" stroke="#61DAFB" strokeWidth="1.6" />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="12" fill="#0B0D18" stroke="#E2E8F0" strokeWidth="1.5" />
          <path d="M11.5 21.5V10.5L22 23.5" stroke="#F8FAFC" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M20.5 10.5V17" stroke="#F8FAFC" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="5" fill="#3178C6" />
          <path d="M9.5 15H16.5M13 15V24" stroke="#FFF" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M23.5 16.2C22.8 15.3 21.6 15 20.5 15C18.9 15 17.8 15.9 17.8 17.2C17.8 18.6 18.9 19.1 20.8 19.7C22.5 20.2 23.7 20.7 23.7 22.2C23.7 23.6 22.4 24.4 20.6 24.4C19.2 24.4 18 23.9 17.3 23" stroke="#FFF" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="5" fill="#F7DF1E" />
          <path d="M14.5 14.5V21.5C14.5 23.2 13.4 24.2 11.7 24.2C10.5 24.2 9.6 23.6 9.1 22.7" stroke="#111827" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M23.5 16C22.8 15.1 21.8 14.7 20.6 14.7C19 14.7 18 15.6 18 16.9C18 18.2 19 18.8 20.8 19.3C22.4 19.8 23.6 20.4 23.6 21.9C23.6 23.3 22.3 24.2 20.6 24.2C19.2 24.2 18.1 23.7 17.4 22.8" stroke="#111827" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "redux":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path d="M20.5 22.5C23.8 20.8 25.5 17 24.2 13.5C23.2 10.7 20.4 9 17.5 9.2" stroke="#A78BFA" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M11 10.5C8 12.6 7 16.8 9 20.2C10.5 22.7 13.5 24 16.5 23.4" stroke="#A78BFA" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M12.5 20.5C14.8 23.2 19 24 22 22C24.2 20.5 25.2 17.7 24.4 15.1" stroke="#7C3AED" strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="16.5" cy="11.5" r="2" fill="#C084FC" />
          <circle cx="11.2" cy="20.4" r="2" fill="#C084FC" />
          <circle cx="21.5" cy="20.4" r="2" fill="#C084FC" />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M16 9.5C12.5 9.5 10.3 11.2 9.5 14.5C10.7 12.8 12.1 12.2 13.7 12.6C14.6 12.8 15.3 13.5 16 14.3C17.2 15.5 18.6 16.8 21.5 16.8C25 16.8 27.2 15.1 28 11.8C26.8 13.5 25.4 14.1 23.8 13.7C22.9 13.5 22.2 12.8 21.5 12C20.3 10.8 18.9 9.5 16 9.5ZM9.5 17C6 17 3.8 18.7 3 22C4.2 20.3 5.6 19.7 7.2 20.1C8.1 20.3 8.8 21 9.5 21.8C10.7 23 12.1 24.3 15 24.3C18.5 24.3 20.7 22.6 21.5 19.3C20.3 21 18.9 21.6 17.3 21.2C16.4 21 15.7 20.3 15 19.5C13.8 18.3 12.4 17 9.5 17Z"
            fill="#38BDF8"
          />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path d="M16 3.5L27 9.8V22.2L16 28.5L5 22.2V9.8L16 3.5Z" fill="#172B1D" stroke="#68A063" strokeWidth="1.8" />
          <text x="16" y="19" textAnchor="middle" fill="#84CC16" fontSize="8.5" fontWeight="700" fontFamily="monospace">
            JS
          </text>
        </svg>
      );
    case "nestjs":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M16 4C10.5 4 6.5 8 6.5 13.5C6.5 18 9.2 21.5 13 23.5L11.5 27.5C15 26.5 18 24.5 20.2 22C23.5 19.5 25.5 16.5 25.5 13C25.5 8 21.5 4 16 4Z"
            fill="#E0234E"
            fillOpacity="0.2"
            stroke="#E0234E"
            strokeWidth="1.7"
          />
          <circle cx="14" cy="13" r="1.5" fill="#F43F5E" />
          <path d="M14 17.5C16.2 18.5 18.8 17.5 20 15.2" stroke="#F43F5E" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "express":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="6" width="26" height="20" rx="5" fill="#121422" stroke="#94A3B8" strokeWidth="1.3" />
          <text x="16" y="19.5" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontWeight="600" fontFamily="monospace">
            ex
          </text>
        </svg>
      );
    case "api":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="6" width="26" height="20" rx="5" fill="#16142B" stroke="#8B5CF6" strokeWidth="1.3" />
          <text x="16" y="19" textAnchor="middle" fill="#C4B5FD" fontSize="8.5" fontWeight="700" fontFamily="monospace">
            {`{API}`}
          </text>
        </svg>
      );
    case "aws":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <text x="16" y="16" textAnchor="middle" fill="#F8FAFC" fontSize="10.5" fontWeight="800" fontFamily="sans-serif">
            aws
          </text>
          <path d="M6.5 20.5C11.5 24 20.5 24 25.5 20" stroke="#FF9900" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M23.5 18.5L26.2 19.8L24.8 22.3" stroke="#FF9900" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "docker":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path d="M5 17.5H26.5C26 22 22.5 25 16 25C10 25 6 22 5 17.5Z" fill="#2496ED" />
          <rect x="8.5" y="12.5" width="3.5" height="3.2" rx="0.6" fill="#38BDF8" />
          <rect x="13" y="12.5" width="3.5" height="3.2" rx="0.6" fill="#38BDF8" />
          <rect x="17.5" y="12.5" width="3.5" height="3.2" rx="0.6" fill="#38BDF8" />
          <rect x="13" y="8.5" width="3.5" height="3.2" rx="0.6" fill="#7DD3FC" />
          <rect x="17.5" y="8.5" width="3.5" height="3.2" rx="0.6" fill="#7DD3FC" />
        </svg>
      );
    case "cicd":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M11 11.5C8.5 11.5 6.5 13.5 6.5 16C6.5 18.5 8.5 20.5 11 20.5C13.8 20.5 15.8 16 15.8 16C15.8 16 17.8 11.5 21 11.5C23.5 11.5 25.5 13.5 25.5 16C25.5 18.5 23.5 20.5 21 20.5C18.2 20.5 16.2 16 16.2 16"
            stroke="#38BDF8"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );
    case "postgres":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M16 5.5C11.5 5.5 8 8.7 8 13.2C8 16.6 9.8 19.2 12.2 20.5V25.5C12.2 26.3 13 26.8 13.7 26.4L16 25L18.3 26.4C19 26.8 19.8 26.3 19.8 25.5V20.5C22.2 19.2 24 16.6 24 13.2C24 8.7 20.5 5.5 16 5.5Z"
            fill="#336791"
            fillOpacity="0.28"
            stroke="#60A5FA"
            strokeWidth="1.7"
          />
          <circle cx="13.5" cy="12.5" r="1.1" fill="#BFDBFE" />
          <circle cx="18.5" cy="12.5" r="1.1" fill="#BFDBFE" />
        </svg>
      );
    case "mongodb":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path d="M16 4.5C16 4.5 22.5 10.5 22.5 17C22.5 21.8 19.3 25 16 26.5C12.7 25 9.5 21.8 9.5 17C9.5 10.5 16 4.5 16 4.5Z" fill="#22C55E" fillOpacity="0.22" stroke="#4ADE80" strokeWidth="1.7" />
          <path d="M16 10V27.5" stroke="#4ADE80" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "gemini":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="gemGrad" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
              <stop stopColor="#60A5FA" />
              <stop offset="0.5" stopColor="#C084FC" />
              <stop offset="1" stopColor="#F472B6" />
            </linearGradient>
          </defs>
          <path
            d="M16 3.5C17.4 10.5 21.5 14.6 28.5 16C21.5 17.4 17.4 21.5 16 28.5C14.6 21.5 10.5 17.4 3.5 16C10.5 14.6 14.6 10.5 16 3.5Z"
            fill="url(#gemGrad)"
          />
        </svg>
      );
    case "openai":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="11" stroke="#E2E8F0" strokeWidth="1.4" strokeDasharray="3.2 2" />
          <path d="M16 7.5V24.5M8.6 11.7L23.4 20.3M23.4 11.7L8.6 20.3" stroke="#E2E8F0" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "antigravity":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path d="M16 5L25 25L16 20.5L7 25L16 5Z" fill="#A855F7" fillOpacity="0.28" stroke="#C084FC" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
      );
    case "cursor":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path d="M7 10L16 4.5L25 10V22L16 27.5L7 22V10Z" fill="#0EA5E9" fillOpacity="0.2" stroke="#38BDF8" strokeWidth="1.7" />
          <path d="M12.5 12L21 16L12.5 20L14.5 16L12.5 12Z" fill="#7DD3FC" />
        </svg>
      );
    case "jest":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path d="M10 7H22L19 16L22.5 24.5C20 26.5 12 26.5 9.5 24.5L13 16L10 7Z" fill="#99425B" fillOpacity="0.35" stroke="#FB7185" strokeWidth="1.7" strokeLinejoin="round" />
          <circle cx="11" cy="24" r="1.8" fill="#FB7185" />
          <circle cx="21" cy="24" r="1.8" fill="#FB7185" />
        </svg>
      );
    case "okta":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="10.5" stroke="#60A5FA" strokeWidth="3.5" />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16 4.5C9.6 4.5 4.5 9.6 4.5 16C4.5 21.1 7.8 25.4 12.4 26.9C13 27 13.2 26.6 13.2 26.3V24.1C10 24.8 9.3 22.8 9.3 22.8C8.8 21.5 8 21.1 8 21.1C7 20.4 8.1 20.4 8.1 20.4C9.2 20.5 9.8 21.6 9.8 21.6C10.8 23.3 12.5 22.8 13.2 22.5C13.3 21.8 13.6 21.3 13.9 21C11.3 20.7 8.6 19.7 8.6 15.3C8.6 14.1 9 13 9.8 12.2C9.7 11.9 9.3 10.7 9.9 9.2C9.9 9.2 10.9 8.9 13.2 10.4C14.1 10.1 15 10 16 10C17 10 17.9 10.1 18.8 10.4C21.1 8.9 22.1 9.2 22.1 9.2C22.7 10.7 22.3 11.9 22.2 12.2C23 13 23.4 14.1 23.4 15.3C23.4 19.7 20.7 20.7 18.1 21C18.5 21.4 18.8 22.1 18.8 23.1V26.3C18.8 26.6 19 27 19.6 26.9C24.2 25.4 27.5 21.1 27.5 16C27.5 9.6 22.4 4.5 16 4.5Z"
            fill="#E2E8F0"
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
        className={`${box} flex shrink-0 items-center justify-center border border-white/25 bg-[#0c0e1a] shadow-[0_0_20px_rgba(168,85,247,0.16)]`}
      >
        <div className="border-[1.8px] border-white px-1 py-0.5 text-[9px] font-black leading-none tracking-tighter text-white">
          DAZN
        </div>
      </div>
    );
  }

  if (type === "dg") {
    return (
      <div
        className={`${box} flex shrink-0 items-center justify-center border border-purple-400/25 bg-[#121325]`}
      >
        <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" aria-hidden="true">
          <circle cx="14" cy="14" r="9.5" stroke="#38BDF8" strokeWidth="1.6" strokeDasharray="4 2" />
          <path d="M9.5 14.5C9.5 11.7 11.7 9.5 14.5 9.5H17.5V18.5H14.5C11.7 18.5 9.5 16.3 9.5 14.5Z" stroke="#C084FC" strokeWidth="1.7" />
        </svg>
      </div>
    );
  }

  if (type === "tu") {
    return (
      <div
        className={`${box} flex shrink-0 items-center justify-center border border-indigo-400/25 bg-[#111326] text-xs font-extrabold tracking-tight text-indigo-300`}
      >
        TU
      </div>
    );
  }

  if (type === "ai") {
    return (
      <div
        className={`${box} flex shrink-0 items-center justify-center border border-purple-400/30 bg-purple-950/40 text-purple-300`}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M9 3h6M10 3v5.5L5.4 17.3A2 2 0 0 0 7.2 20h9.6a2 2 0 0 0 1.8-2.7L14 8.5V3" />
          <path d="M8.5 14h7" stroke="#C084FC" />
        </svg>
      </div>
    );
  }

  if (type === "micro") {
    return (
      <div
        className={`${box} flex shrink-0 items-center justify-center border border-sky-400/30 bg-sky-950/35 text-sky-300`}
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
      className={`${box} flex shrink-0 items-center justify-center border border-emerald-400/30 bg-emerald-950/30 text-emerald-300`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M9 4v16M15 4v10" />
      </svg>
    </div>
  );
}
