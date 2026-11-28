export const SITE = {
  name: "Muhammad Usman",
  title: "Muhammad Usman",
  description: "Projects and write-ups: optimisation, forecasting, simulators and tools people actually used.",
  github: "https://github.com/COMPUTATION-NOT-FOUND",
  // TODO(you): add your LinkedIn URL and a contact email, or leave them out.
  linkedin: "",
  email: "",
  cv: "/cv.pdf",
};

/** Drafts show up in `npm run dev` with a Draft label and are left out of the built site. */
export const showDraft = (draft: boolean) => !draft || import.meta.env.DEV;

export const formatDate = (d: Date) =>
  d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
