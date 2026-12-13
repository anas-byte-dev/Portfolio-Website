import type { ReactNode } from 'react'

export function TechLogo({
  name,
  className = 'h-7 w-7',
}: {
  name: string
  className?: string
}) {
  const key = name.toLowerCase()

  const icons: Record<string, ReactNode> = {
    java: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <path
          d="M11.7 23.4s-1.2.7.9.9c2.5.3 3.8.2 6.6-.3 0 0 .7.5 1.8.9-6.3 2.7-14.3-.2-9.3-1.5zm-.8-3.4s-1.4 1 .7 1.2c2.7.3 4.8.3 8.5-.4 0 0 .5.5 1.3.8-7.6 2.2-16 .2-10.5-1.6z"
          fill="#5382A1"
        />
        <path
          d="M17.4 14.3c1.6 1.8-.4 3.4-.4 3.4s4-2 2.2-4.6c-1.7-2.4-3-3.6 4.1-7.7 0 0-11.2 2.8-5.9 8.9z"
          fill="#E76F00"
        />
        <path
          d="M24.9 25.9s.9.7-1 1.3c-3.5 1.1-14.6 1.4-17.7 0-1.1-.5 1-1.2 1.6-1.3.7-.2 1.1-.1 1.1-.1-1.3-.9-8.1 1.7-3.5 2.5 12.6 2 23-.9 19.5-2.4zM12.3 16.5s-5.7 1.4-2 1.9c1.5.2 4.6.2 7.5-.1 2.3-.2 4.7-.6 4.7-.6s-.8.4-1.4.8c-5.8 1.5-17 .8-13.8-.7 2.7-1.3 5-1.3 5-1.3zm10.2 5.6c5.9-3.1 3.2-6 1.3-5.6-.5.1-.7.2-.7.2s.2-.3.5-.4c3.8-1.3 6.7 3.9-1.2 6 0 0 .1-.1.1-.2z"
          fill="#5382A1"
        />
        <path
          d="M18.6 3s3.3 3.3-3.1 8.3c-5.1 4-1.2 6.3 0 8.9-3-2.7-5.2-5-3.7-7.2 2.2-3.2 8.2-4.8 6.8-10z"
          fill="#E76F00"
        />
        <path
          d="M12.9 29.3c5.7.4 14.5-.2 14.7-2.9 0 0-.4 1-4.7 1.8-4.9.9-10.9.8-14.5.2 0 0 .7.6 4.5.9z"
          fill="#5382A1"
        />
      </svg>
    ),
    sql: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <ellipse cx="16" cy="7.5" rx="10" ry="3.5" fill="#3B82F6" />
        <path
          d="M6 7.5v6.5c0 1.93 4.48 3.5 10 3.5s10-1.57 10-3.5V7.5"
          fill="#2563EB"
        />
        <path
          d="M6 14v6.5c0 1.93 4.48 3.5 10 3.5s10-1.57 10-3.5V14"
          fill="#1D4ED8"
        />
        <path
          d="M6 20.5V25c0 1.93 4.48 3.5 10 3.5s10-1.57 10-3.5v-4.5"
          fill="#1E40AF"
        />
        <ellipse cx="16" cy="7.5" rx="10" ry="3.5" fill="#60A5FA" />
        <rect x="8.5" y="14" width="15" height="8.5" rx="2" fill="#0F172A" fillOpacity="0.85" />
        <text
          x="16"
          y="20.2"
          textAnchor="middle"
          fontSize="6.4"
          fontWeight="800"
          fontFamily="monospace"
          fill="#93C5FD"
        >
          SQL
        </text>
      </svg>
    ),
    javascript: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <rect x="2" y="2" width="28" height="28" rx="5" fill="#F7DF1E" />
        <path
          d="M17.9 23.4c.5.9 1.2 1.5 2.4 1.5 1 0 1.7-.5 1.7-1.2 0-.8-.7-1.1-1.8-1.6l-.6-.3c-1.8-.8-2.9-1.7-2.9-3.7 0-1.8 1.4-3.2 3.6-3.2 1.5 0 2.7.5 3.4 2l-1.9 1.2c-.4-.7-.9-1-1.6-1-.7 0-1.2.5-1.2 1 0 .7.4 1 1.5 1.5l.6.3c2.1.9 3.2 1.8 3.2 3.8 0 2.2-1.7 3.4-4 3.4-2.2 0-3.7-1.1-4.4-2.5l2-1.2zm-8.6.2c.4.7.7 1.3 1.6 1.3.8 0 1.3-.3 1.3-1.6v-8.4h2.5v8.4c0 2.6-1.5 3.8-3.7 3.8-2 0-3.2-1-3.7-2.3l2-1.2z"
          fill="#111827"
        />
      </svg>
    ),
    typescript: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <rect x="2" y="2" width="28" height="28" rx="5" fill="#3178C6" />
        <path
          d="M14.8 16.5H11v10.2H8.5V16.5H4.7v-2.1h10.1v2.1zm1.8 7.5c.6.6 1.6 1 2.7 1 1.2 0 1.8-.5 1.8-1.2 0-.8-.5-1.1-2-1.6-2-.7-3.1-1.7-3.1-3.5 0-2 1.6-3.4 4-3.4 1.4 0 2.5.4 3.2 1l-.9 1.9c-.6-.4-1.4-.8-2.3-.8-1 0-1.6.5-1.6 1.1 0 .7.6 1 2.1 1.6 2 .8 3 1.7 3 3.5 0 2.1-1.6 3.5-4.3 3.5-1.6 0-2.9-.5-3.7-1.2l1.1-1.9z"
          fill="#FFFFFF"
        />
      </svg>
    ),
    python: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <path
          d="M15.9 3.5c-6.3 0-5.9 2.7-5.9 2.7l.01 2.8h6v.9H7.6S3.5 9.4 3.5 16c0 6.5 3.6 6.3 3.6 6.3h2.1v-3s-.1-3.6 3.5-3.6h6.1s3.4.05 3.4-3.3V6.9s.5-3.4-6.3-3.4zm-3.4 1.9a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2z"
          fill="#3776AB"
        />
        <path
          d="M16.1 28.5c6.3 0 5.9-2.7 5.9-2.7l-.01-2.8h-6v-.9h8.4s4.1.5 4.1-6.1c0-6.5-3.6-6.3-3.6-6.3h-2.1v3s.1 3.6-3.5 3.6h-6.1s-3.4-.05-3.4 3.3v5.5s-.5 3.4 6.3 3.4zm3.4-1.9a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2z"
          fill="#FFD43B"
        />
      </svg>
    ),
    html5: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <path d="M5 3l2 22.5L16 28l9-2.5L27 3H5z" fill="#E34F26" />
        <path d="M16 5v21l7.3-2L25 5H16z" fill="#EF652A" />
        <path
          d="M16 13.5h-4.1l-.3-3.2H16V7.2H8.4l.8 9.4H16v-3.1zm0 8.2l-3.5-1-.2-2.5H9.2l.4 5 6.4 1.8v-3.3z"
          fill="#EBEBEB"
        />
        <path
          d="M16 13.5v3.1h3.7l-.3 4.1-3.4 1v3.3l6.3-1.8.8-9.7H16zm0-6.3v3.1h7.3l.3-3.1H16z"
          fill="#FFFFFF"
        />
      </svg>
    ),
    css3: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <path d="M5 3l2 22.5L16 28l9-2.5L27 3H5z" fill="#1572B6" />
        <path d="M16 5v21l7.3-2L25 5H16z" fill="#33A9DC" />
        <path
          d="M16 13.5h-4.3l-.3-3.1H16V7.3H8.3l.7 9.3H16v-3.1zm0 8.1l-3.4-.9-.2-2.4H9.3l.4 4.8 6.3 1.8v-3.3z"
          fill="#EBEBEB"
        />
        <path
          d="M16 13.5v3.1h3.7l-.3 4-3.4 1v3.3l6.3-1.8.9-9.6H16zm0-6.2v3.1h7.3l.3-3.1H16z"
          fill="#FFFFFF"
        />
      </svg>
    ),
    springboot: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <path
          d="M27.3 9.5L17.4 3.8a2.8 2.8 0 0 0-2.8 0L4.7 9.5A2.8 2.8 0 0 0 3.3 12v11.4a2.8 2.8 0 0 0 1.4 2.4l9.9 5.7a2.8 2.8 0 0 0 2.8 0l9.9-5.7a2.8 2.8 0 0 0 1.4-2.4V12a2.8 2.8 0 0 0-1.4-2.5z"
          fill="#6DB33F"
        />
        <path
          d="M16 9v6.5"
          stroke="#FFFFFF"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M11.6 12.1a6.4 6.4 0 1 0 8.8 0"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    ),
    spring: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <circle cx="16" cy="16" r="13" fill="#6DB33F" />
        <path
          d="M22.2 9.8c-.4.9-.9 1.6-1.6 2.1-2.2-1.4-5.4-1.5-8.2.4-3.2 2.1-4.3 5.8-3 8.9 0 0 2.8-3.8 7.5-4.7 1.6-.3 3.4-.3 4.8.6.9-2.2.9-5-.5-7.3z"
          fill="#FFFFFF"
        />
        <circle cx="11.2" cy="21.2" r="1.2" fill="#6DB33F" />
      </svg>
    ),
    springsecurity: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <path
          d="M16 3L5.5 7.4v7.7c0 6.8 4.5 12.4 10.5 14 6-1.6 10.5-7.2 10.5-14V7.4L16 3z"
          fill="#6DB33F"
        />
        <rect x="11.5" y="14.2" width="9" height="7" rx="1.5" fill="#FFFFFF" />
        <path
          d="M13.2 14.2v-2a2.8 2.8 0 1 1 5.6 0v2"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <circle cx="16" cy="17.6" r="1.1" fill="#6DB33F" />
      </svg>
    ),
    jpa: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <rect x="4" y="5" width="11" height="9" rx="2.2" fill="#10B981" />
        <rect x="17" y="18" width="11" height="9" rx="2.2" fill="#059669" />
        <path
          d="M15 9.5h4.5A2.5 2.5 0 0 1 22 12v6"
          fill="none"
          stroke="#34D399"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="9.5" cy="9.5" r="1.8" fill="#FFFFFF" />
        <circle cx="22.5" cy="22.5" r="1.8" fill="#FFFFFF" />
      </svg>
    ),
    hibernate: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <path d="M9.5 4h8l4 7h-8l-4-7z" fill="#59666C" />
        <path d="M5.5 11l4-7 4 7-4 7-4-7z" fill="#BCAE79" />
        <path d="M14.5 28h8l4-7h-8l-4 7z" fill="#BCAE79" />
        <path d="M18.5 21l4 7 4-7-4-7-4 7z" fill="#59666C" />
      </svg>
    ),
    jdbc: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <rect x="4" y="7" width="8" height="18" rx="2" fill="#E76F00" />
        <rect x="20" y="7" width="8" height="18" rx="2" fill="#2563EB" />
        <path
          d="M12 13h8M12 19h8"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    ),
    rest: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <rect x="3" y="5" width="26" height="22" rx="5" fill="#0EA5E9" fillOpacity="0.18" stroke="#0EA5E9" strokeWidth="1.8" />
        <text
          x="16"
          y="18.5"
          textAnchor="middle"
          fontSize="9"
          fontWeight="800"
          fontFamily="monospace"
          fill="#0EA5E9"
        >
          {'{ }'}
        </text>
      </svg>
    ),
    react: (
      <svg viewBox="-11.5 -10.23174 23 20.46348" className={className} aria-hidden="true">
        <circle cx="0" cy="0" r="2.1" fill="#61DAFB" />
        <g stroke="#61DAFB" strokeWidth="1.15" fill="none">
          <ellipse rx="10.5" ry="4.1" />
          <ellipse rx="10.5" ry="4.1" transform="rotate(60)" />
          <ellipse rx="10.5" ry="4.1" transform="rotate(120)" />
        </g>
      </svg>
    ),
    reactrouter: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <circle cx="8" cy="22" r="3.4" fill="#F44250" />
        <circle cx="24" cy="10" r="3.4" fill="#F44250" />
        <circle cx="24" cy="22" r="3.4" fill="#CA4245" />
        <circle cx="15.5" cy="10" r="3.4" fill="#F44250" />
        <path
          d="M10.5 19.8l3.5-7M18.9 10h1.7M11.4 22h9.2"
          stroke="#F44250"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    ),
    tailwindcss: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <path
          d="M16 7.5c-4.3 0-7 2.1-8 6.4 1.6-2.1 3.5-2.9 5.6-2.4 1.2.3 2.1 1.2 3 2.2 1.6 1.6 3.4 3.4 7.4 3.4 4.3 0 7-2.1 8-6.4-1.6 2.1-3.5 2.9-5.6 2.4-1.2-.3-2.1-1.2-3-2.2C21.8 9.3 20 7.5 16 7.5zM8 17.1c-4.3 0-7 2.1-8 6.4 1.6-2.1 3.5-2.9 5.6-2.4 1.2.3 2.1 1.2 3 2.2 1.6 1.6 3.4 3.4 7.4 3.4 4.3 0 7-2.1 8-6.4-1.6 2.1-3.5 2.9-5.6 2.4-1.2-.3-2.1-1.2-3-2.2-1.6-1.6-3.4-3.4-7.4-3.4z"
          fill="#06B6D4"
        />
      </svg>
    ),
    vite: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <path d="M28.5 6.8L16.7 28a1 1 0 0 1-1.7 0L3.5 6.8a1 1 0 0 1 1.1-1.4L16 7.5l11.4-2.1a1 1 0 0 1 1.1 1.4z" fill="#646CFF" />
        <path d="M21.4 3.5L13.1 5.1l-.9 12.2 3.7-.9-1 5.2 6.8-8.2-3.9.8 3.6-10.7z" fill="#FFD028" />
      </svg>
    ),
    axios: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <path d="M14.5 5v18.5l-4.5-4.3V9.3L14.5 5z" fill="#5A29E4" />
        <path d="M17.5 27V8.5l4.5 4.3v9.9L17.5 27z" fill="#8B5CF6" />
      </svg>
    ),
    nextjs: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <circle cx="16" cy="16" r="13" className="fill-foreground" />
        <path
          d="M11.5 21.5V10.5h1.8l8.6 12.1a11 11 0 0 1-1.5 1.1L13.1 13.5v8h-1.6zm7.6-11h1.7v8.2l-1.7-2.4V10.5z"
          className="fill-background"
        />
      </svg>
    ),
    jspdf: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <path d="M7 3h12l7 7v19H7V3z" fill="#DC2626" />
        <path d="M19 3v7h7l-7-7z" fill="#FCA5A5" />
        <text
          x="16.5"
          y="22"
          textAnchor="middle"
          fontSize="7"
          fontWeight="800"
          fontFamily="sans-serif"
          fill="#FFFFFF"
        >
          PDF
        </text>
      </svg>
    ),
    postgresql: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <path
          d="M22.8 6.8c-1.8-.9-4-.7-5.6.3-1-.5-2.2-.7-3.4-.5-2.9.4-5.1 2.9-5.3 6.1-.2 2.9.8 5.6 2.5 7.2.4.4.8 1.2.8 2.1v4.2c0 1.2.9 2.1 2.1 2.1s2.1-.9 2.1-2.1v-3.2c1 .1 2.1-.1 3.1-.7v3.4c0 1 .8 1.8 1.8 1.8s1.8-.8 1.8-1.8v-4.8c1.9-1.7 3.1-4.5 2.9-7.6-.2-3-1.4-5.4-2.8-6.5z"
          fill="#336791"
        />
        <circle cx="13.5" cy="12.5" r="1.2" fill="#FFFFFF" />
        <circle cx="19" cy="12.5" r="1.2" fill="#FFFFFF" />
        <path
          d="M15.8 16.5v5.5c0 1.4.9 2.4 2.1 2.4"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
    mysql: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <path
          d="M6.5 22.5c2.2-5.4 6.5-10.3 12.1-12 2.3-.7 4.4-.2 5.4 1.3.7 1 .5 2.5-.4 3.4-.8.8-1.9.7-2.6.1-.5-.5-.6-1.2-.2-1.8-.9-.3-2.2.1-3.3 1-1.6 1.3-2.9 3.6-3.7 6.3 2.7-.7 5.6-.3 8.1 1.1.4.2.5.7.2 1-.3.4-.8.4-1.2.2-2.2-1.2-4.7-1.4-7.1-.7-.5.2-1-.2-1-.7-.1-.5-.4-.9-.8-1.2-1.6 1.1-3.1 2.5-4.3 4.2-.4.5-1.4-.1-1.2-2.2z"
          fill="#00758F"
        />
        <path
          d="M22.5 24.5h3.5M18.5 24.5h2.5"
          stroke="#F29111"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    ),
    supabase: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <path
          d="M18.2 27.6c-.8 1-2.4.4-2.4-.9V17.4h9.4c1.7 0 2.6 1.9 1.6 3.3l-8.6 6.9z"
          fill="#3ECF8E"
        />
        <path
          d="M13.8 4.4c.8-1 2.4-.4 2.4.9v9.3H6.8c-1.7 0-2.6-1.9-1.6-3.3l8.6-6.9z"
          fill="#24B47E"
        />
      </svg>
    ),
    h2: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <rect x="3" y="5" width="26" height="22" rx="5" fill="#1D4ED8" />
        <text
          x="16"
          y="20.2"
          textAnchor="middle"
          fontSize="11.5"
          fontWeight="800"
          fontFamily="monospace"
          fill="#FFFFFF"
        >
          H2
        </text>
      </svg>
    ),
    indexing: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <rect x="4" y="6" width="24" height="5" rx="1.5" fill="#10B981" />
        <rect x="4" y="13.5" width="15" height="5" rx="1.5" fill="#34D399" />
        <rect x="4" y="21" width="10" height="5" rx="1.5" fill="#6EE7B7" />
        <circle cx="24" cy="21" r="4.5" fill="none" stroke="#10B981" strokeWidth="2.2" />
        <path d="M27.2 24.2l2.3 2.3" stroke="#10B981" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
    optimization: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <circle cx="16" cy="16" r="12" fill="#F59E0B" fillOpacity="0.16" stroke="#F59E0B" strokeWidth="2" />
        <path d="M17.5 7.5L10.5 17h5.5l-1.5 7.5 7-9.5H16l1.5-7.5z" fill="#F59E0B" />
      </svg>
    ),
    git: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <path
          d="M28.4 14.5L17.5 3.6a2.1 2.1 0 0 0-3 0l-2.3 2.3 2.9 2.9a2.5 2.5 0 0 1 3.1 3.2l2.8 2.8a2.5 2.5 0 1 1-1.5 1.4l-2.6-2.6v6.8a2.5 2.5 0 1 1-2-.1v-6.9a2.5 2.5 0 0 1-1.4-3.3L10.7 7.3 3.6 14.5a2.1 2.1 0 0 0 0 3l10.9 10.9a2.1 2.1 0 0 0 3 0l10.9-10.9a2.1 2.1 0 0 0 0-3z"
          fill="#F05032"
        />
      </svg>
    ),
    github: (
      <svg viewBox="0 0 24 24" className={`${className} text-foreground`} fill="currentColor" aria-hidden="true">
        <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.05-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.39 1.24-3.23-.13-.3-.54-1.53.11-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02 0 2.05.14 3 .4 2.29-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.88.12 3.18.77.84 1.23 1.92 1.23 3.23 0 4.62-2.81 5.64-5.49 5.94.43.37.81 1.1.81 2.22 0 1.61-.01 2.9-.01 3.29 0 .32.21.7.82.58A12.01 12.01 0 0 0 24 12.5C24 5.87 18.63.5 12 .5z" />
      </svg>
    ),
    docker: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <g fill="#2496ED">
          <rect x="7" y="13" width="3.5" height="3.2" rx="0.4" />
          <rect x="11.2" y="13" width="3.5" height="3.2" rx="0.4" />
          <rect x="15.4" y="13" width="3.5" height="3.2" rx="0.4" />
          <rect x="11.2" y="9" width="3.5" height="3.2" rx="0.4" />
          <rect x="15.4" y="9" width="3.5" height="3.2" rx="0.4" />
          <rect x="15.4" y="5" width="3.5" height="3.2" rx="0.4" />
          <rect x="19.6" y="13" width="3.5" height="3.2" rx="0.4" />
          <path d="M29.4 16.4c-.8-.5-2.5-.7-3.8-.4-.2-1.4-1-2.6-2.4-3.6l-.8-.5-.5.8c-.7 1.1-.9 2.7-.2 3.9-.5.3-1.4.6-2.6.6H3.2l-.1.8c-.2 2.9.6 5.9 2.4 8 1.9 2.2 4.8 3.3 8.5 3.3 8.1 0 14.1-3.7 16.9-10.5 1.1 0 3.5 0 4.7-2.3l.3-.5-.5-.6z" />
        </g>
      </svg>
    ),
    maven: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <path d="M4 24V8h4.2l4.8 9.2L17.8 8H22v16h-3.6V13.8l-4.2 8h-2.4l-4.2-8V24H4z" fill="#C71A36" />
        <path d="M23.5 14.5l4.5-6.5v16h-4.5v-9.5z" fill="#F97316" />
      </svg>
    ),
    postman: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <circle cx="16" cy="16" r="13" fill="#FF6C37" />
        <path
          d="M21.2 10.8l-7.8 4.6 3.2 3.2 4.6-7.8zm-6.1 6.1l-3.6 3.6M13.3 15.1l-2.1-2.1"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <circle cx="16" cy="16" r="2" fill="#FFFFFF" />
      </svg>
    ),
    swagger: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <circle cx="16" cy="16" r="13" fill="#85EA2D" />
        <text
          x="16"
          y="19.5"
          textAnchor="middle"
          fontSize="11.5"
          fontWeight="800"
          fontFamily="monospace"
          fill="#173600"
        >
          {'{..}'}
        </text>
      </svg>
    ),
    junit: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <circle cx="16" cy="16" r="13" fill="#25A162" />
        <path
          d="M16 3A13 13 0 0 0 3 16h13V3z"
          fill="#DC524A"
        />
        <path
          d="M10.5 16.8l3.7 3.7 7.3-7.8"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    mockmvc: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <path
          d="M12 5h8M14 5v6.5L7.8 23.2A2.5 2.5 0 0 0 10 27h12a2.5 2.5 0 0 0 2.2-3.8L18 11.5V5"
          fill="none"
          stroke="#6DB33F"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M9.7 21h12.6l1.3 2.5A1.3 1.3 0 0 1 22.4 25H9.6a1.3 1.3 0 0 1-1.2-1.5L9.7 21z" fill="#6DB33F" />
      </svg>
    ),
    oop: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <rect x="11" y="4" width="10" height="7" rx="1.8" fill="#6366F1" />
        <rect x="4" y="21" width="10" height="7" rx="1.8" fill="#818CF8" />
        <rect x="18" y="21" width="10" height="7" rx="1.8" fill="#818CF8" />
        <path d="M16 11v5M9 21v-5h14v5" fill="none" stroke="#6366F1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    collections: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <rect x="5" y="6" width="22" height="5.5" rx="1.8" fill="#F59E0B" />
        <rect x="5" y="13.5" width="22" height="5.5" rx="1.8" fill="#D97706" />
        <rect x="5" y="21" width="22" height="5.5" rx="1.8" fill="#B45309" />
      </svg>
    ),
    dsa: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <path d="M16 8l-7 8M16 8l7 8M9 16l-3.5 8M9 16l3.5 8M23 16l3.5 8" stroke="#14B8A6" strokeWidth="2" strokeLinecap="round" />
        <circle cx="16" cy="7" r="3" fill="#0D9488" />
        <circle cx="9" cy="16" r="2.8" fill="#14B8A6" />
        <circle cx="23" cy="16" r="2.8" fill="#14B8A6" />
        <circle cx="5.5" cy="24.5" r="2.4" fill="#2DD4BF" />
        <circle cx="12.5" cy="24.5" r="2.4" fill="#2DD4BF" />
        <circle cx="26.5" cy="24.5" r="2.4" fill="#2DD4BF" />
      </svg>
    ),
    dbms: (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <rect x="4" y="6" width="24" height="20" rx="3" fill="none" stroke="#3B82F6" strokeWidth="2" />
        <path d="M4 12h24M12 12v14" stroke="#3B82F6" strokeWidth="2" />
        <rect x="5" y="7" width="22" height="4" fill="#3B82F6" fillOpacity="0.25" />
      </svg>
    ),
  }

  return (
    icons[key] ?? (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <rect x="4" y="4" width="24" height="24" rx="6" fill="currentColor" fillOpacity="0.14" />
        <path d="M12 12l-4 4 4 4M20 12l4 4-4 4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    )
  )
}
