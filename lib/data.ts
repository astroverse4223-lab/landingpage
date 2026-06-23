export type Project = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: "AI" | "Platform" | "Community" | "Business" | "Studio";
  status: "Live" | "Building" | "Beta" | "Concept";
  tech: string[];
  features: string[];
  stats: { label: string; value: string }[];
  accent: "electric" | "neon" | "cyan";
  glyph: string; // single-letter logo fallback
  url?: string;
  repo?: string;
};

/**
 * Real projects pulled from https://github.com/astroverse4223-lab
 * Taglines + descriptions are intentionally short — edit freely.
 * `url` = live homepage (only when the repo's GitHub homepage is set).
 * `repo` = source on GitHub.
 */
export const projects: Project[] = [
  {
    id: "myspaceclone",
    title: "myspaceclone",
    tagline: "A modern MySpace, reimagined.",
    description:
      "A modern social platform clone with profile pages, connections, and the feel of classic social networking — built fresh in TypeScript.",
    category: "Platform",
    status: "Building",
    tech: ["TypeScript", "React", "Next.js", "Tailwind", "Vercel"],
    features: [
      "Profile system with custom themes",
      "Connections / friends graph",
      "Modern, responsive UI",
      "TypeScript end-to-end",
    ],
    stats: [
      { label: "Language", value: "TypeScript" },
      { label: "Codebase", value: "402 KB" },
      { label: "Last Push", value: "Today" },
      { label: "Status", value: "Active" },
    ],
    accent: "electric",
    glyph: "M",
    repo: "https://github.com/astroverse4223-lab/myspaceclone",
  },
  {
    id: "zeus",
    title: "Zeus",
    tagline: "Flagship JavaScript application.",
    description:
      "A large-scale JavaScript project — the biggest repo in the lineup by source size. Still under active development; details land as features ship.",
    category: "Platform",
    status: "Building",
    tech: ["JavaScript", "Node.js", "Frontend Stack"],
    features: [
      "Substantial JS codebase (~1 MB)",
      "Active iteration, recent commits",
      "Custom UI + interaction layer",
      "Designed for scale",
    ],
    stats: [
      { label: "Language", value: "JavaScript" },
      { label: "Codebase", value: "988 KB" },
      { label: "Last Push", value: "Today" },
      { label: "Status", value: "Active" },
    ],
    accent: "neon",
    glyph: "Z",
    repo: "https://github.com/astroverse4223-lab/zeus",
  },
  {
    id: "universe",
    title: "Universe",
    tagline: "An expansive, live TypeScript project.",
    description:
      "A massive TypeScript codebase — by far the largest in the lineup — currently deployed live. Heavy on assets, designed for an immersive experience.",
    category: "Studio",
    status: "Live",
    tech: ["TypeScript", "Frontend Stack", "Vercel"],
    features: [
      "Production deployment on Vercel",
      "Heavy asset + media pipeline",
      "TypeScript end-to-end",
      "Optimized for performance",
    ],
    stats: [
      { label: "Language", value: "TypeScript" },
      { label: "Codebase", value: "68 MB" },
      { label: "Status", value: "Deployed" },
      { label: "Hosting", value: "Vercel" },
    ],
    accent: "cyan",
    glyph: "U",
    url: "https://universe-ruby.vercel.app",
    repo: "https://github.com/astroverse4223-lab/Universe",
  },
  {
    id: "jarvis-omega",
    title: "JarvisOmega",
    tagline: "Local-first AI assistant runtime.",
    description:
      "Python-based AI assistant project. Heavy, opinionated, designed to run locally with a real, persistent agent runtime.",
    category: "AI",
    status: "Beta",
    tech: ["Python", "Local LLMs", "Agent Runtime", "Ollama"],
    features: [
      "Local-first architecture",
      "Python AI runtime",
      "Persistent agent core",
      "Open-source — already forked once",
    ],
    stats: [
      { label: "Language", value: "Python" },
      { label: "Codebase", value: "39 MB" },
      { label: "Forks", value: "1" },
      { label: "Status", value: "Beta" },
    ],
    accent: "electric",
    glyph: "J",
    repo: "https://github.com/astroverse4223-lab/JarvisOmega",
  },
  {
    id: "speedtyping",
    title: "speedtyping",
    tagline: "A live typing-speed test.",
    description:
      "A live, interactive typing-speed test built in TypeScript and deployed to Vercel. Pure utility, designed to feel snappy.",
    category: "Platform",
    status: "Live",
    tech: ["TypeScript", "React", "Vercel"],
    features: [
      "Live typing-speed test",
      "Real-time WPM + accuracy",
      "Responsive, snappy UI",
      "Deployed on Vercel",
    ],
    stats: [
      { label: "Language", value: "TypeScript" },
      { label: "Codebase", value: "74 KB" },
      { label: "Status", value: "Deployed" },
      { label: "Hosting", value: "Vercel" },
    ],
    accent: "cyan",
    glyph: "S",
    url: "https://speedtyping-vert.vercel.app",
    repo: "https://github.com/astroverse4223-lab/speedtyping",
  },
  {
    id: "mandelbrot-set",
    title: "mandelbrotSet",
    tagline: "An interactive fractal explorer.",
    description:
      "A live, interactive Mandelbrot-set explorer rendered in TypeScript. Pan, zoom, and explore the world's most famous fractal in real time.",
    category: "Studio",
    status: "Live",
    tech: ["TypeScript", "Canvas / WebGL", "Vercel"],
    features: [
      "Real-time fractal rendering",
      "Interactive pan + zoom",
      "Math-driven visuals",
      "Deployed on Vercel",
    ],
    stats: [
      { label: "Language", value: "TypeScript" },
      { label: "Codebase", value: "47 KB" },
      { label: "Status", value: "Deployed" },
      { label: "Hosting", value: "Vercel" },
    ],
    accent: "neon",
    glyph: "M",
    url: "https://mandelbrot-set-six.vercel.app",
    repo: "https://github.com/astroverse4223-lab/mandelbrotSet",
  },
];

export type Skill = {
  name: string;
  category: "Frontend" | "Backend" | "AI" | "Tools";
  level: number; // 0-100
};

export const skills: Skill[] = [
  { name: "HTML", category: "Frontend", level: 95 },
  { name: "CSS", category: "Frontend", level: 92 },
  { name: "JavaScript", category: "Frontend", level: 95 },
  { name: "React", category: "Frontend", level: 94 },
  { name: "Next.js", category: "Frontend", level: 92 },
  { name: "Node.js", category: "Backend", level: 90 },
  { name: "Python", category: "Backend", level: 88 },
  { name: "MongoDB", category: "Backend", level: 86 },
  { name: "Express", category: "Backend", level: 88 },
  { name: "Ollama", category: "AI", level: 90 },
  { name: "Local LLMs", category: "AI", level: 88 },
  { name: "Prompt Engineering", category: "AI", level: 92 },
  { name: "AI Agents", category: "AI", level: 90 },
  { name: "Git", category: "Tools", level: 92 },
  { name: "Docker", category: "Tools", level: 80 },
  { name: "AWS", category: "Tools", level: 78 },
];

export type TimelineEntry = {
  year: string;
  title: string;
  org?: string;
  description: string;
  highlight?: string;
};

export const timeline: TimelineEntry[] = [
  {
    year: "2017 — 2020",
    title: "Automotive Technician",
    org: "Independent + Dealerships",
    description:
      "Diagnosed complex drivability issues, mastered diagnostics workflows, and built a precision mindset that still shapes how I engineer software.",
    highlight: "ASE Certified",
  },
  {
    year: "2020 — 2022",
    title: "Full Stack Development",
    org: "Self-taught + Production Work",
    description:
      "Shipped production web apps with React, Next.js, Node, and MongoDB. Learned to think in systems, ship in iterations, and own the full stack.",
    highlight: "20+ Shipped Apps",
  },
  {
    year: "2022 — 2024",
    title: "AI Development",
    org: "Personal + Open Source",
    description:
      "Dove deep into local LLMs, agent runtimes, and AI tooling. Built Jarvis Omega as a personal control center for everything AI.",
    highlight: "40+ Models Integrated",
  },
  {
    year: "2024 — Now",
    title: "Entrepreneur & Builder",
    org: "Hawley Digital",
    description:
      "Building an ecosystem of products — platforms, communities, AI tools, and real-world businesses. Long-term, compounding, technical.",
    highlight: "6 Active Ventures",
  },
];

export type Stat = {
  label: string;
  value: number;
  suffix?: string;
  format?: "compact" | "plain";
};

export const stats: Stat[] = [
  { label: "Projects Built", value: 32, format: "compact" },
  { label: "Years Learning", value: 7, format: "plain" },
  { label: "Lines of Code", value: 480_000, format: "compact" },
  { label: "AI Systems Created", value: 11, format: "plain" },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  initials: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "David builds like an architect with a creator's soul. His AI tools are the real deal — production-grade, opinionated, and beautiful.",
    name: "A. Mercer",
    role: "CTO, Neural Forge",
    initials: "AM",
  },
  {
    quote:
      "The kind of developer who ships what other people only talk about. Fast, deep, and dead-reliable on hard problems.",
    name: "R. Tanaka",
    role: "Founder, Hyperlink Labs",
    initials: "RT",
  },
  {
    quote:
      "Working with David felt like hiring a small studio that thinks like a founder. We shipped a community platform in eight weeks.",
    name: "S. Okafor",
    role: "Head of Product, Realm Collective",
    initials: "SO",
  },
  {
    quote:
      "Polished, futuristic, and actually works at 60fps on mobile. David's the rare designer-engineer who can do both at world-class level.",
    name: "L. Vance",
    role: "Design Lead, Atlas Studio",
    initials: "LV",
  },
];

export type EcosystemNode = {
  id: string;
  label: string;
  hint?: string;
  tone: "electric" | "neon" | "cyan";
};

export const ecosystem: EcosystemNode[] = [
  { id: "jarvis", label: "Jarvis Omega", hint: "Local AI Runtime", tone: "electric" },
  { id: "ai-tools", label: "AI Tools", hint: "Agents • Content • Vision", tone: "cyan" },
  { id: "platforms", label: "Web Platforms", hint: "SocialSphere • MySpace+", tone: "electric" },
  { id: "communities", label: "Communities", hint: "Realm Of Legends", tone: "neon" },
  { id: "businesses", label: "Businesses", hint: "Mobile Mechanic + More", tone: "cyan" },
];
