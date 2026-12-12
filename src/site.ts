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
    tagline: "Constraint solvers, full-stack platforms, normalized SQL, and self-hostable tools.",
    description:
      "Production-minded web and desktop applications built for real classes, societies, and teams—with automated tests and zero-setup demos.",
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

/** Drafts show up in `npm run dev` with a Draft label and are left out of the built site. */
export const showDraft = (draft: boolean) => !draft || import.meta.env.DEV;

export const formatDate = (d: Date) =>
  d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
