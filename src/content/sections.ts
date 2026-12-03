// The page's sections. Each one also has its own address (/about, /experience …) that
// opens the page scrolled to it; the address bar then goes back to the plain domain.

export const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

/** "/experience" → "experience"; anything that is not a section → null. */
export function sectionFromPath(pathname: string): SectionId | null {
  const id = pathname.replace(/^\/+|\/+$/g, "").toLowerCase();
  return sections.find((s) => s.id === id)?.id ?? null;
}
