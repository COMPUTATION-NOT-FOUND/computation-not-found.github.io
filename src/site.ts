export const SITE = {
  name: "Muhammad Usman",
  title: "Muhammad Usman",
  description: "Projects and write-ups: optimisation, forecasting, simulators and tools people actually used.",
  github: "https://github.com/COMPUTATION-NOT-FOUND",
  linkedin: "",
  email: "",
  // Path to a CV PDF under public/, or "" to hide the CV button.
  cv: "",
};

/** Drafts show up in `npm run dev` with a Draft label and are left out of the built site. */
export const showDraft = (draft: boolean) => !draft || import.meta.env.DEV;

export const formatDate = (d: Date) =>
  d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
