import {
  BarChart3,
  ClipboardCheck,
  Code2,
  Database,
  Layers,
  Palette,
  Sparkles,
  Terminal,
  Users,
} from "lucide-react";

type TechIconProps = {
  name: string;
  className?: string;
};

function normalizeKey(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/[._-]+/g, " ")
    .replace(/\s+/g, " ");
}

/**
 * Menampilkan logo SVG berwarna resmi untuk bahasa pemrograman, framework,
 * database, dan tool populer (Java, Laravel, Filament, MySQL, JS/TS, React,
 * Next.js, HTML, CSS, PHP, Python, Docker, Figma, Git, dll.), dengan fallback
 * ikon Lucide semantik untuk skill analisis, desain, atau kolaborasi.
 */
export function TechIcon({ name, className = "size-4" }: TechIconProps) {
  const key = normalizeKey(name);
  const svgProps = {
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": true as const,
    className: `${className} shrink-0`,
  };

  // --- JAVA ---
  if (key === "java" || key.startsWith("java ")) {
    return (
      <svg {...svgProps}>
        <path
          d="M11.6 3.2c1.1 1.3-.9 2.2-.3 3.5.4.8 1.4 1.1 1.2 2.2-.8-.6-1.8-1-2-2-.3-1.2 1.1-2.1 1.1-3.7Z"
          fill="#EA2D2E"
        />
        <path
          d="M14.6 4.4c.8.9-.6 1.7-.2 2.6.3.6 1 .8.9 1.6-.6-.4-1.3-.8-1.5-1.5-.2-.9.8-1.6.8-2.7Z"
          fill="#EA2D2E"
        />
        <path
          d="M6.2 11.2h9.2v3.6a4.6 4.6 0 0 1-9.2 0v-3.6Z"
          fill="#5382A1"
        />
        <path
          d="M15.4 12h1.5a2 2 0 0 1 0 4h-1.5"
          stroke="#5382A1"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M5 19.6c3.2 1.2 9.4 1.2 12.6-.2"
          stroke="#ED8B00"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="M7 21.4c2.4.7 6.8.7 9.2-.1"
          stroke="#5382A1"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // --- JAVASCRIPT ---
  if (key === "javascript" || key === "js" || key === "ecmascript") {
    return (
      <svg {...svgProps}>
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#F7DF1E" />
        <path
          d="M10.4 10.6v5.7c0 1.4-.7 2.2-2.1 2.2-.9 0-1.6-.4-2-1l1.2-.8c.2.4.5.6.9.6.5 0 .8-.3.8-1v-5.7h1.2Zm5.6 1.5c-.3-.5-.7-.8-1.3-.8-.6 0-1 .3-1 .8 0 .5.4.8 1.2 1.1l.5.2c1.4.6 2.1 1.3 2.1 2.6 0 1.5-1.1 2.5-2.8 2.5-1.5 0-2.5-.7-3-1.7l1.2-.8c.3.6.8 1.1 1.7 1.1.8 0 1.3-.4 1.3-1 0-.6-.4-.9-1.3-1.3l-.5-.2c-1.3-.5-2-1.2-2-2.5 0-1.4 1.1-2.3 2.6-2.3 1.2 0 2 .5 2.5 1.4l-1.2.9Z"
          fill="#111318"
        />
      </svg>
    );
  }

  // --- TYPESCRIPT ---
  if (key === "typescript" || key === "ts") {
    return (
      <svg {...svgProps}>
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#3178C6" />
        <path
          d="M6.4 11.4h4.7v1.3H9.5v5.6H8v-5.6H6.4v-1.3Zm10.7.9c-.4-.4-.9-.7-1.6-.7-.7 0-1.1.3-1.1.7 0 .5.4.7 1.3 1.1l.6.2c1.5.6 2.2 1.3 2.2 2.6 0 1.5-1.2 2.4-2.9 2.4-1.4 0-2.5-.6-3.1-1.5l1.1-.9c.4.6 1 1 1.9 1 .8 0 1.4-.4 1.4-.9 0-.6-.4-.9-1.4-1.2l-.6-.2c-1.3-.5-2-1.2-2-2.4 0-1.4 1.1-2.3 2.7-2.3 1.2 0 2.1.4 2.7 1.2l-1.2.9Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  // --- HTML / HTML5 ---
  if (key === "html" || key === "html5" || key.startsWith("html ")) {
    return (
      <svg {...svgProps}>
        <path d="M3.5 2.5h17l-1.5 16.5L12 21.5 5 19 3.5 2.5Z" fill="#E34F26" />
        <path d="M12 4v15.9l5.5-1.9 1.2-14H12Z" fill="#EF652A" />
        <path
          d="M7.5 7h9l-.2 2.2H9.9l.2 2.2h6l-.5 5.4-3.6 1.1-3.6-1.1-.2-2.6h2.2l.1 1.2 1.5.4 1.5-.4.2-2.1H8.1L7.5 7Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  // --- CSS / CSS3 ---
  if (key === "css" || key === "css3" || key.startsWith("css ")) {
    return (
      <svg {...svgProps}>
        <path d="M3.5 2.5h17l-1.5 16.5L12 21.5 5 19 3.5 2.5Z" fill="#1572B6" />
        <path d="M12 4v15.9l5.5-1.9 1.2-14H12Z" fill="#33A9DC" />
        <path
          d="M7.5 7h9l-.5 5.6-.4 4.2-3.6 1.1-3.6-1.1-.2-2.6h2.2l.1 1.2 1.5.4 1.5-.4.2-2.2H8.4l-.2-2.1h5.6l.2-2H7.7L7.5 7Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  // --- LARAVEL ---
  if (key.includes("laravel")) {
    return (
      <svg {...svgProps}>
        <path
          d="M3.5 6.8 8 4.2l4.5 2.6v5.2l4-2.3 4 2.3v5.1l-8 4.6-4.5-2.6v-5.2L3.5 11.4V6.8Z"
          stroke="#FF2D20"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M3.5 6.8 8 9.4l4.5-2.6M8 9.4v9.7m4.5-7.1 4 2.3 4-2.3m-4 2.3v5"
          stroke="#FF2D20"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // --- FILAMENT ---
  if (key.includes("filament")) {
    return (
      <svg {...svgProps}>
        <rect
          x="2.5"
          y="2.5"
          width="19"
          height="19"
          rx="5"
          fill="#F59E0B"
          fillOpacity="0.16"
          stroke="#F59E0B"
          strokeWidth="1.5"
        />
        <path
          d="M8 7.5h8.5l-1.4 2.6H10.6v2.1h4.6l-1.4 2.5h-3.2V18H8V7.5Z"
          fill="#F59E0B"
        />
      </svg>
    );
  }

  // --- PHP ---
  if (key === "php" || key.startsWith("php ")) {
    return (
      <svg {...svgProps}>
        <ellipse cx="12" cy="12" rx="10.2" ry="6.2" fill="#777BB4" />
        <text
          x="12"
          y="14.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="7.4"
          fontWeight="800"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          letterSpacing="-0.3"
        >
          php
        </text>
      </svg>
    );
  }

  // --- MYSQL ---
  if (key.includes("mysql") || key.includes("mariadb")) {
    return (
      <svg {...svgProps}>
        <ellipse
          cx="12"
          cy="6.2"
          rx="7.5"
          ry="3"
          fill="#00758F"
          fillOpacity="0.22"
          stroke="#00758F"
          strokeWidth="1.7"
        />
        <path
          d="M4.5 6.2v11.3c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6.2"
          stroke="#00758F"
          strokeWidth="1.7"
        />
        <path
          d="M4.5 11.8c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3"
          stroke="#F29111"
          strokeWidth="1.7"
        />
      </svg>
    );
  }

  // --- POSTGRESQL ---
  if (key.includes("postgres") || key === "pgsql") {
    return (
      <svg {...svgProps}>
        <path
          d="M12 3.2c-4.4 0-7.5 1.4-7.5 3.2v11.2c0 1.8 3.1 3.2 7.5 3.2s7.5-1.4 7.5-3.2V6.4c0-1.8-3.1-3.2-7.5-3.2Z"
          fill="#4169E1"
          fillOpacity="0.18"
          stroke="#4169E1"
          strokeWidth="1.7"
        />
        <ellipse cx="12" cy="6.4" rx="7.5" ry="3.2" stroke="#4169E1" strokeWidth="1.7" />
        <path
          d="M8.8 12.2c.8-1 2.2-1.4 3.4-.8 1.2.5 2 1.8 2 3.4"
          stroke="#4169E1"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // --- REACT ---
  if (key === "react" || key === "reactjs" || key === "react js" || key.includes("react native")) {
    return (
      <svg {...svgProps}>
        <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.5" />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          transform="rotate(60 12 12)"
          stroke="#61DAFB"
          strokeWidth="1.5"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          transform="rotate(120 12 12)"
          stroke="#61DAFB"
          strokeWidth="1.5"
        />
      </svg>
    );
  }

  // --- NEXT.JS ---
  if (key === "next" || key === "nextjs" || key === "next js") {
    return (
      <svg {...svgProps}>
        <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.7" />
        <path
          d="M8.6 16V8.5l7.9 9.5M15.4 8.5v4.4"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // --- VITE ---
  if (key === "vite" || key === "vitejs" || key === "vite js") {
    return (
      <svg {...svgProps}>
        <path
          d="M20.6 5.4 12.6 20c-.3.5-1 .5-1.2 0L3.4 5.4c-.3-.5.2-1.1.8-1l7.8 1.4 7.8-1.4c.6-.1 1.1.5.8 1Z"
          fill="#646CFF"
        />
        <path
          d="M15.6 3 9.7 4.2c-.3.1-.5.3-.5.6l-.4 6.1c0 .4.4.7.8.6l1.7-.4c.4-.1.7.3.6.7l-.5 2.6c-.1.4.3.8.7.6l1.1-.3c.4-.1.7.2.6.6l-.8 3.9c-.1.3.4.5.6.2l4.7-9.4c.2-.4-.1-.8-.6-.7l-1.8.3c-.4.1-.7-.3-.6-.7l1.1-4.1c.1-.4-.3-.8-.7-.8Z"
          fill="#FFCA28"
        />
      </svg>
    );
  }

  // --- TAILWIND CSS ---
  if (key.includes("tailwind")) {
    return (
      <svg {...svgProps}>
        <path
          d="M6.8 10.6c.7-2.6 2.3-3.9 4.9-3.9 3.2 0 3.6 2.4 5.2 2.8 1.1.3 2-.1 2.9-1.2-.7 2.6-2.3 3.9-4.9 3.9-3.2 0-3.6-2.4-5.2-2.8-1.1-.3-2 .1-2.9 1.2Zm-3 5.2c.7-2.6 2.3-3.9 4.9-3.9 3.2 0 3.6 2.4 5.2 2.8 1.1.3 2-.1 2.9-1.2-.7 2.6-2.3 3.9-4.9 3.9-3.2 0-3.6-2.4-5.2-2.8-1.1-.3-2 .1-2.9 1.2Z"
          fill="#06B6D4"
        />
      </svg>
    );
  }

  // --- BOOTSTRAP ---
  if (key.includes("bootstrap")) {
    return (
      <svg {...svgProps}>
        <rect x="3" y="3" width="18" height="18" rx="4.5" fill="#7952B3" />
        <path
          d="M9 7.5h3.5c1.6 0 2.7.8 2.7 2.1 0 1-.6 1.7-1.5 2v.1c1.2.2 1.9 1 1.9 2.2 0 1.6-1.2 2.6-3.1 2.6H9V7.5Zm2.1 3.5h1.2c.8 0 1.3-.4 1.3-1.1s-.5-1-1.3-1h-1.2v2.1Zm0 4h1.4c.9 0 1.4-.4 1.4-1.2 0-.8-.5-1.2-1.4-1.2h-1.4V15Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  // --- VUE ---
  if (key === "vue" || key === "vuejs" || key === "vue js" || key.includes("nuxt")) {
    return (
      <svg {...svgProps}>
        <path d="M2.5 4.5h4.2L12 13.8l5.3-9.3h4.2L12 20.5 2.5 4.5Z" fill="#41B883" />
        <path d="M6.7 4.5h3.1L12 8.4l2.2-3.9h3.1L12 13.8 6.7 4.5Z" fill="#35495E" />
      </svg>
    );
  }

  // --- NODE.JS ---
  if (key === "node" || key === "nodejs" || key === "node js") {
    return (
      <svg {...svgProps}>
        <path
          d="M12 2.6 20 7.2v9.6L12 21.4 4 16.8V7.2L12 2.6Z"
          fill="#5FA04E"
          fillOpacity="0.2"
          stroke="#5FA04E"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M9.4 15V9l5.2 6V9"
          stroke="#5FA04E"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // --- PYTHON ---
  if (key.includes("python")) {
    return (
      <svg {...svgProps}>
        <path
          d="M11.9 3C8.5 3 8.8 4.5 8.8 4.5v2h3.4v.7H6.6S4 7 4 10.6s2.2 3.5 2.2 3.5h1.4v-2c0-1.5 1.2-2.6 2.7-2.6h4.4c1.3 0 2.3-1 2.3-2.3V5.4C17 3.8 15.3 3 11.9 3Zm-1.5 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"
          fill="#3776AB"
        />
        <path
          d="M12.1 21c3.4 0 3.1-1.5 3.1-1.5v-2h-3.4v-.7h5.6s2.6.2 2.6-3.4-2.2-3.5-2.2-3.5h-1.4v2c0 1.5-1.2 2.6-2.7 2.6H9.3c-1.3 0-2.3 1-2.3 2.3v1.8C7 20.2 8.7 21 12.1 21Zm1.5-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z"
          fill="#FFD43B"
        />
      </svg>
    );
  }

  // --- SPRING / SPRING BOOT ---
  if (key.includes("spring")) {
    return (
      <svg {...svgProps}>
        <path
          d="M19.5 4.8C17.2 6.8 14.4 6 11.5 6 7 6 4 9.2 4 13.4c0 3.4 2.4 6.2 6.3 6.6 5.2.5 9.7-3.4 9.7-9.6 0-2-.2-3.8-.5-5.6Z"
          fill="#6DB33F"
        />
        <path
          d="M8.5 15.8c2.2-.8 5.2-2.8 7.4-6"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // --- GO / GOLANG ---
  if (key === "go" || key === "golang") {
    return (
      <svg {...svgProps}>
        <rect x="2" y="5" width="20" height="14" rx="4" fill="#00ADD8" />
        <text
          x="12"
          y="14.7"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="8.5"
          fontWeight="800"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          GO
        </text>
      </svg>
    );
  }

  // --- KOTLIN ---
  if (key.includes("kotlin")) {
    return (
      <svg {...svgProps}>
        <path d="M4 4h16l-8 8 8 8H4V4Z" fill="#7F52FF" />
        <path d="M4 4h8l-8 8V4Z" fill="#C711E1" />
        <path d="M4 20l8-8 8 8H4Z" fill="#E44857" />
      </svg>
    );
  }

  // --- FLUTTER / DART ---
  if (key.includes("flutter") || key === "dart") {
    return (
      <svg {...svgProps}>
        <path d="M13.6 2.8 4.8 11.6l2.8 2.8L19.2 2.8h-5.6Z" fill="#45D1FD" />
        <path d="M13.6 11.2 9 15.8l2.8 2.8 7.4-7.4h-5.6Z" fill="#45D1FD" />
        <path d="M9 15.8 11.8 18.6l4.4-1.5-2.6-2.8L9 15.8Z" fill="#02569B" />
        <path d="M11.8 18.6 13.6 21.2h5.6l-4.6-4.6-2.8 2Z" fill="#0175C2" />
      </svg>
    );
  }

  // --- MONGODB ---
  if (key.includes("mongo")) {
    return (
      <svg {...svgProps}>
        <path
          d="M12 2.8c2.9 3.6 4.8 6.8 4.8 10.2 0 3.3-2 5.7-4.8 7.1-2.8-1.4-4.8-3.8-4.8-7.1 0-3.4 1.9-6.6 4.8-10.2Z"
          fill="#47A248"
        />
        <path d="M12 8.5v12.8" stroke="#D1FAE5" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }

  // --- SUPABASE ---
  if (key.includes("supabase")) {
    return (
      <svg {...svgProps}>
        <path
          d="M13.4 20.6c-.5.7-1.6.3-1.6-.5v-6.8h6.4c1.2 0 1.8 1.4 1.1 2.3l-5.9 5Z"
          fill="#3ECF8E"
        />
        <path
          d="M10.6 3.4c.5-.7 1.6-.3 1.6.5v6.8H5.8c-1.2 0-1.8-1.4-1.1-2.3l5.9-5Z"
          fill="#24B47E"
        />
      </svg>
    );
  }

  // --- FIREBASE ---
  if (key.includes("firebase")) {
    return (
      <svg {...svgProps}>
        <path d="M6.2 17.6 8.6 4.2c.1-.7 1.1-.8 1.4-.2l2.6 4.9 3.2-3.1c.5-.5 1.4-.2 1.5.5l1.6 11.3-6.4 3.6-6.3-3.6Z" fill="#FFCA28" />
        <path d="M6.2 17.6 12.6 8.9l6.3 8.7-6.4 3.6-6.3-3.6Z" fill="#FFA000" />
      </svg>
    );
  }

  // --- REDIS ---
  if (key.includes("redis")) {
    return (
      <svg {...svgProps}>
        <path d="M12 4.5 20 8l-8 3.5L4 8l8-3.5Z" fill="#DC382D" />
        <path d="M4 12l8 3.5 8-3.5" stroke="#DC382D" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4 16l8 3.5 8-3.5" stroke="#A41E11" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // --- PRISMA ---
  if (key.includes("prisma")) {
    return (
      <svg {...svgProps}>
        <path
          d="M11.1 3.4 4.4 16.8l3.5 3.8 11.7-3.4L11.1 3.4Z"
          stroke="#5A67D8"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path d="M11.1 3.4 7.9 20.6" stroke="#5A67D8" strokeWidth="1.6" />
      </svg>
    );
  }

  // --- GIT ---
  if (key === "git") {
    return (
      <svg {...svgProps}>
        <rect
          x="12"
          y="2.4"
          width="13.6"
          height="13.6"
          rx="2.6"
          transform="rotate(45 12 2.4)"
          fill="#F05032"
        />
        <circle cx="10.2" cy="9.2" r="1.4" fill="#FFFFFF" />
        <circle cx="10.2" cy="15.2" r="1.4" fill="#FFFFFF" />
        <circle cx="15" cy="12.2" r="1.4" fill="#FFFFFF" />
        <path
          d="M10.2 10.6v3.2m0-4.6 3.8 2.4"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // --- GITHUB ---
  if (key.includes("github")) {
    return (
      <svg {...svgProps}>
        <path
          fill="currentColor"
          d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.6-.2.6-.5v-1.7c-2.6.6-3.2-1.1-3.2-1.1-.4-1.1-1-1.4-1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.8.8.1-.6.3-1.1.6-1.3-2.1-.2-4.3-1-4.3-4.7 0-1 .4-1.9 1-2.6-.1-.2-.4-1.2.1-2.5 0 0 .8-.3 2.6 1a9.1 9.1 0 0 1 4.8 0c1.8-1.3 2.6-1 2.6-1 .5 1.3.2 2.3.1 2.5.6.7 1 1.5 1 2.6 0 3.7-2.2 4.5-4.3 4.7.4.3.7.9.7 1.8v2.7c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5Z"
        />
      </svg>
    );
  }

  // --- DOCKER ---
  if (key.includes("docker")) {
    return (
      <svg {...svgProps}>
        <path
          d="M7 9.5h2.2v2H7v-2Zm2.8 0H12v2H9.8v-2Zm2.8 0h2.2v2h-2.2v-2Zm-2.8-2.6H12v2H9.8v-2Zm2.8 0h2.2v2h-2.2v-2Z"
          fill="#2496ED"
        />
        <path
          d="M3.5 12.6h13.6c.7-1.1 1.8-1.5 2.9-1.2.4 1.1.1 2.3-.7 3.1-1.2 2.8-4 4.3-7.6 4.3-4.6 0-8.2-2.2-8.2-6.2Z"
          fill="#2496ED"
        />
      </svg>
    );
  }

  // --- FIGMA ---
  if (key.includes("figma")) {
    return (
      <svg {...svgProps}>
        <path d="M9 3h3v6H9a3 3 0 0 1 0-6Z" fill="#F24E1E" />
        <path d="M12 3h3a3 3 0 0 1 0 6h-3V3Z" fill="#FF7262" />
        <path d="M9 9h3v6H9a3 3 0 0 1 0-6Z" fill="#A259FF" />
        <circle cx="15" cy="12" r="3" fill="#1ABCFE" />
        <path d="M9 15h3v3a3 3 0 1 1-3-3Z" fill="#0ACF83" />
      </svg>
    );
  }

  // --- LIVEWIRE ---
  if (key.includes("livewire")) {
    return (
      <svg {...svgProps}>
        <path
          d="M13.5 3 5.8 13h5.4L10.4 21l7.8-10h-5.4L13.5 3Z"
          fill="#FB70A9"
        />
      </svg>
    );
  }

  // --- ALPINE.JS ---
  if (key.includes("alpine")) {
    return (
      <svg {...svgProps}>
        <path d="M16.5 7.5 21 12l-4.5 4.5L12 12l4.5-4.5Z" fill="#77C1D2" />
        <path d="M7.5 7.5 16.5 16.5H7.5L3 12l4.5-4.5Z" fill="#2D3441" className="dark:fill-[#A7DCE8]" />
      </svg>
    );
  }

  // --- WORDPRESS ---
  if (key.includes("wordpress")) {
    return (
      <svg {...svgProps}>
        <circle cx="12" cy="12" r="9.2" stroke="#21759B" strokeWidth="1.7" />
        <path
          d="M6.8 9 9.5 17l2.5-6.8L14.5 17l2.7-8"
          stroke="#21759B"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // --- VERCEL ---
  if (key.includes("vercel")) {
    return (
      <svg {...svgProps}>
        <path d="M12 4.2 21 19.5H3L12 4.2Z" fill="currentColor" />
      </svg>
    );
  }

  // --- EXPRESS ---
  if (key.includes("express")) {
    return (
      <svg {...svgProps}>
        <rect
          x="2.5"
          y="4.5"
          width="19"
          height="15"
          rx="4"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <text
          x="12"
          y="14.5"
          textAnchor="middle"
          fill="currentColor"
          fontSize="8"
          fontWeight="700"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          EX
        </text>
      </svg>
    );
  }

  // --- C / C++ / C# ---
  if (key === "c" || key === "c++" || key === "cpp" || key === "c#" || key === "csharp") {
    const color = key.includes("#") || key.includes("sharp") ? "#68217A" : "#00599C";
    const label = key.includes("#") || key.includes("sharp") ? "C#" : key === "c" ? "C" : "C++";
    return (
      <svg {...svgProps}>
        <path d="M12 2.5 20.2 7.2v9.6L12 21.5 3.8 16.8V7.2L12 2.5Z" fill={color} />
        <text
          x="12"
          y="14.6"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize={label.length > 2 ? "6.6" : "8"}
          fontWeight="800"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          {label}
        </text>
      </svg>
    );
  }

  // --- SEMANTIC FALLBACKS FOR DOMAIN & SOFT SKILLS ---
  if (
    key.includes("design") ||
    key.includes("desain") ||
    /\bui\b/.test(key) ||
    /\bux\b/.test(key)
  ) {
    return <Palette aria-hidden="true" className={`${className} shrink-0 text-[#a855f7]`} strokeWidth={1.9} />;
  }
  if (key.includes("data") || key.includes("analis") && key.includes("data") || key.includes("analytics")) {
    return <BarChart3 aria-hidden="true" className={`${className} shrink-0 text-[#10b981]`} strokeWidth={1.9} />;
  }
  if (key.includes("kebutuhan") || key.includes("requirement") || key.includes("analisis") || key.includes("analysis")) {
    return <ClipboardCheck aria-hidden="true" className={`${className} shrink-0 text-accent-secondary-text`} strokeWidth={1.9} />;
  }
  if (key.includes("kolaborasi") || key.includes("klien") || key.includes("client") || key.includes("team")) {
    return <Users aria-hidden="true" className={`${className} shrink-0 text-accent`} strokeWidth={1.9} />;
  }
  if (/\bai\b/.test(key) || key.includes("machine learning")) {
    return <Sparkles aria-hidden="true" className={`${className} shrink-0 text-[#a855f7]`} strokeWidth={1.9} />;
  }
  if (key.includes("sql") || key.includes("database") || key.includes("sqlite")) {
    return <Database aria-hidden="true" className={`${className} shrink-0 text-[#0ea5e9]`} strokeWidth={1.9} />;
  }
  if (
    key.includes("linux") ||
    key.includes("bash") ||
    /\bcli\b/.test(key) ||
    /\bapi\b/.test(key) ||
    /\brest\b/.test(key)
  ) {
    return <Terminal aria-hidden="true" className={`${className} shrink-0 text-[#f59e0b]`} strokeWidth={1.9} />;
  }
  if (key.includes("erp") || key.includes("sistem")) {
    return <Layers aria-hidden="true" className={`${className} shrink-0 text-accent-secondary-text`} strokeWidth={1.9} />;
  }

  return <Code2 aria-hidden="true" className={`${className} shrink-0 text-accent-secondary-text`} strokeWidth={1.9} />;
}

