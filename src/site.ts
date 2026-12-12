export const SITE = {
  name: "Muhammad Usman",
  shortName: "USMAN",
  title: "Muhammad Usman — AI & Software Engineer",
  description:
    "AI engineering, full-stack software systems, and low-level simulators—each backed by live demos, interactive sandboxes, and real benchmarks.",
  github: "https://github.com/COMPUTATION-NOT-FOUND",
  linkedin: "",
  email: "",
  cv: "",
};

export type TrackId = "ai" | "swe" | "systems";

export const TRACKS: Record<
  TrackId,
  {
    id: TrackId;
    num: string;
    label: string;
    shortLabel: string;
    tagline: string;
    description: string;
  }
> = {
  ai: {
    id: "ai",
    num: "01",
    label: "AI & ML Engineering",
    shortLabel: "AI Engineering",
    tagline: "Optimization, forecasting pipelines, grounded RAG, and imitation learning.",
    description:
      "End-to-end applied ML and mathematical optimization systems evaluated against strict baselines and real-world constraints.",
  },
  swe: {
    id: "swe",
    num: "02",
    label: "Software Engineering",
    shortLabel: "Software Engineering",
    tagline: "Constraint solvers, full-stack platforms, HCI prototypes, and self-hostable tools.",
    description:
      "Production-minded web, desktop, and HCI applications built for real classes, societies, and teams—with automated tests and zero-setup demos.",
  },
  systems: {
    id: "systems",
    num: "03",
    label: "Systems & Algorithms",
    shortLabel: "Systems & Algorithms",
    tagline: "Cycle-accurate CPU RTL, C++17 WebAssembly engines, and MPI edge clusters.",
    description:
      "Performance-critical software close to the metal: hardware pipelines, compressed automata, and distributed parallel computing.",
  },
};

export const TRACK_ORDER: TrackId[] = ["ai", "swe", "systems"];

export interface UpcomingItem {
  title: string;
  domain: string;
  status: string;
  summary: string;
  stack: string;
  url?: string;
  urlLabel?: string;
}

export const UPCOMING_PROJECTS: UpcomingItem[] = [
  {
    title: "Project-GLIDE (Final Year Project)",
    domain: "AI & Autonomous Systems",
    status: "In progress",
    summary:
      "Physics-informed autonomous navigation simulator and evaluation pipeline paired with a Kotlin Android + Arduino car testbed and a reverse-engineered WiFi UDP drone controller.",
    stack: "Python · Kotlin · Arduino · Physics-Informed Navigation",
    url: "https://github.com/Project-GLIDE",
    urlLabel: "GitHub org",
  },
  {
    title: "ipd-os — Game-Theoretic Linux Scheduler",
    domain: "OS Research",
    status: "Report coming soon",
    summary:
      "Real Linux 6.18 sched_ext kernel CPU scheduler where cores play Iterated Prisoner's Dilemma strategies under heavy workloads, benchmarked via hardware performance counters.",
    stack: "C · Linux sched_ext · eBPF · Hardware Perf Counters",
  },
  {
    title: "Octa-C Compiler",
    domain: "Compilers & Systems",
    status: "In progress",
    summary:
      "Statically typed, C-structured language and compiler designed for numerical and matrix computation, with native vector/matrix operators, lexer, single-pass parser, and IR.",
    stack: "Compiler Design · Lexer · Single-Pass Parser · IR",
    url: "https://github.com/Octa-C",
    urlLabel: "GitHub org",
  },
  {
    title: "Taxation AI",
    domain: "Commercial AI Product",
    status: "Private preview",
    summary:
      "Local-first desktop suite for Pakistani FBR tax filing: multi-bank PDF statement parsing, deterministic balance reconciliation, and relationship-aware labeling with git-like versioned SQLite history. Commercial product—code is private.",
    stack: "Rust · Python · SQLite Event Sourcing · Local AI",
  },
  {
    title: "CodeDrill",
    domain: "Mobile & EdTech",
    status: "Coming soon",
    summary:
      "Offline Android CS revision app built around 3–15 minute teach-then-quiz sessions and SM-2 spaced repetition across 8,200+ cards spanning 9 languages, OS, DSA, DB, and system design.",
    stack: "Kotlin · Jetpack Compose · Material 3 · SM-2",
  },
  {
    title: "Offline Urdu Assistive Vision App",
    domain: "HCI & Edge AI",
    status: "Coming soon",
    summary:
      "Privacy-by-construction Android vision assistant for blind and low-vision Urdu speakers: on-device PKR banknote recognition (0.92 calibrated gate), directional scene description, expiry OCR, and volume-key + haptic controls with zero network permissions.",
    stack: "Kotlin · LiteRT · ONNX Runtime · YOLO26n · PP-OCRv6",
  },
];

export const ORGANIZATIONS = [
  {
    name: "Systems Research @ IBA (CSAIR)",
    role: "Member & Technical Blog Contributor",
    summary: "Systems and AI research group at IBA Karachi—publishing research write-ups, benchmarks, and open-source tools.",
    url: "https://csair-iba.github.io/",
    secondaryUrl: "https://csair-iba.github.io/blogs/",
    secondaryLabel: "Research blog",
  },
  {
    name: "Project-GLIDE",
    role: "Final Year Project Collaborator",
    summary: "Autonomous navigation simulator, evaluation pipeline, and hardware testbeds.",
    url: "https://github.com/Project-GLIDE",
  },
  {
    name: "Octa-C",
    role: "Compiler Contributor",
    summary: "Statically typed C-structured language for matrix and numerical computing.",
    url: "https://github.com/Octa-C",
  },
];

/** Drafts show up in `npm run dev` with a Draft label and are left out of the built site. */
export const showDraft = (draft: boolean) => !draft || import.meta.env.DEV;

export const formatDate = (d: Date) =>
  d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
