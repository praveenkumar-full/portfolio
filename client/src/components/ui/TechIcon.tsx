import { useEffect, useState } from "react";
import {
  BrainCircuit,
  Code2,
  Database,
  FileSearch2,
  Sparkles,
  Terminal,
  Waypoints,
  type LucideIcon,
} from "lucide-react";

interface TechIconProps {
  name: string;
  size?: number;
  className?: string;
}

interface BrandLogoEntry {
  match: (key: string) => boolean;
  src: string;
  alt: string;
  imgClassName?: string;
}

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

const BRAND_LOGOS: BrandLogoEntry[] = [
  // Frontend & Web
  {
    match: (k) => k.includes("react"),
    src: `${DEVICON}/react/react-original.svg`,
    alt: "React",
  },
  {
    match: (k) => k.includes("next"),
    src: `${DEVICON}/nextjs/nextjs-original.svg`,
    alt: "Next.js",
    imgClassName: "rounded-full ring-1 ring-white/25",
  },
  {
    match: (k) => k.includes("typescript") || k === "ts",
    src: `${DEVICON}/typescript/typescript-original.svg`,
    alt: "TypeScript",
  },
  {
    match: (k) => k.includes("javascript") || k === "js",
    src: `${DEVICON}/javascript/javascript-original.svg`,
    alt: "JavaScript",
  },
  {
    match: (k) => k.includes("tailwind"),
    src: `${DEVICON}/tailwindcss/tailwindcss-original.svg`,
    alt: "Tailwind CSS",
  },
  {
    match: (k) => k.includes("html"),
    src: `${DEVICON}/html5/html5-original.svg`,
    alt: "HTML5",
  },
  {
    match: (k) => k.includes("wordpress"),
    src: `${DEVICON}/wordpress/wordpress-original.svg`,
    alt: "WordPress",
  },
  {
    match: (k) => k.includes("elementor"),
    src: "https://cdn.simpleicons.org/elementor/FF5C93",
    alt: "Elementor",
  },

  // Backend & APIs
  {
    match: (k) => k.includes("python"),
    src: `${DEVICON}/python/python-original.svg`,
    alt: "Python",
  },
  {
    match: (k) => k.includes("fastapi"),
    src: `${DEVICON}/fastapi/fastapi-original.svg`,
    alt: "FastAPI",
  },
  {
    match: (k) => k.includes("java") && !k.includes("script"),
    src: `${DEVICON}/java/java-original.svg`,
    alt: "Java",
  },
  {
    match: (k) => k.includes("spring"),
    src: `${DEVICON}/spring/spring-original.svg`,
    alt: "Spring Boot",
  },
  {
    match: (k) => k.includes("node"),
    src: `${DEVICON}/nodejs/nodejs-original.svg`,
    alt: "Node.js",
  },
  {
    match: (k) => k.includes("express"),
    src: `${DEVICON}/express/express-original.svg`,
    alt: "Express.js",
    imgClassName: "invert brightness-95",
  },

  // AI Brand Frameworks
  {
    match: (k) => k.includes("langchain"),
    src: "https://cdn.simpleicons.org/langchain",
    alt: "LangChain",
  },
  {
    match: (k) => k.includes("langgraph"),
    src: "https://cdn.simpleicons.org/langgraph",
    alt: "LangGraph",
  },

  // Databases & Cache
  {
    match: (k) => k.includes("postgres"),
    src: `${DEVICON}/postgresql/postgresql-original.svg`,
    alt: "PostgreSQL",
  },
  {
    match: (k) => k.includes("mysql"),
    src: `${DEVICON}/mysql/mysql-original.svg`,
    alt: "MySQL",
  },
  {
    match: (k) => k.includes("mongo"),
    src: `${DEVICON}/mongodb/mongodb-original.svg`,
    alt: "MongoDB",
  },
  {
    match: (k) => k.includes("redis"),
    src: `${DEVICON}/redis/redis-original.svg`,
    alt: "Redis",
  },

  // Tools & Cloud
  {
    match: (k) => k.includes("github"),
    src: `${DEVICON}/github/github-original.svg`,
    alt: "GitHub",
    imgClassName: "invert brightness-95",
  },
  {
    match: (k) => k === "git" || (k.includes("git") && !k.includes("hub")),
    src: `${DEVICON}/git/git-original.svg`,
    alt: "Git",
  },
  {
    match: (k) => k.includes("docker"),
    src: `${DEVICON}/docker/docker-original.svg`,
    alt: "Docker",
  },
  {
    match: (k) => k.includes("linux"),
    src: `${DEVICON}/linux/linux-original.svg`,
    alt: "Linux",
  },
  {
    match: (k) => k.includes("postman"),
    src: `${DEVICON}/postman/postman-original.svg`,
    alt: "Postman",
  },
  {
    match: (k) => k.includes("vercel"),
    src: `${DEVICON}/vercel/vercel-original.svg`,
    alt: "Vercel",
    imgClassName: "invert brightness-95",
  },
];

interface ConceptualIconEntry {
  match: (key: string) => boolean;
  Icon: LucideIcon;
  toneClass: string;
}

const CONCEPTUAL_ICONS: ConceptualIconEntry[] = [
  {
    match: (k) => k.includes("generative") || k === "genai",
    Icon: Sparkles,
    toneClass: "text-cyan-300",
  },
  {
    match: (k) => k.includes("llm") || k.includes("largelanguage"),
    Icon: BrainCircuit,
    toneClass: "text-indigo-300",
  },
  {
    match: (k) => k.includes("rag") || k.includes("retrieval"),
    Icon: FileSearch2,
    toneClass: "text-cyan-300",
  },
  {
    match: (k) => k.includes("prompt"),
    Icon: Terminal,
    toneClass: "text-slate-200",
  },
  {
    match: (k) => k.includes("vector"),
    Icon: Waypoints,
    toneClass: "text-indigo-300",
  },
  {
    match: (k) => k === "sql" || (k.includes("sql") && !k.includes("my") && !k.includes("post")),
    Icon: Database,
    toneClass: "text-cyan-300",
  },
];

export function TechIcon({ name, size = 32, className = "" }: TechIconProps) {
  const key = name.toLowerCase().replace(/[^a-z0-9]/g, "");
  const brand = BRAND_LOGOS.find((item) => item.match(key));
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [brand?.src]);

  if (brand && !failed) {
    return (
      <img
        src={brand.src}
        alt={brand.alt}
        width={size}
        height={size}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className={`shrink-0 object-contain select-none ${brand.imgClassName ?? ""} ${className}`}
        style={{ width: size, height: size }}
      />
    );
  }

  const conceptual = CONCEPTUAL_ICONS.find((item) => item.match(key));
  const Icon = conceptual?.Icon ?? Code2;
  const toneClass = conceptual?.toneClass ?? "text-cyan-300/90";
  const iconSize = Math.round(size * 0.68);

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] ${toneClass} ${className}`}
      style={{ width: size, height: size }}
      aria-label={name}
      role="img"
    >
      <Icon size={iconSize} strokeWidth={1.6} aria-hidden="true" />
    </span>
  );
}
