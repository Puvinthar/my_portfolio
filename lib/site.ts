// Site structure only. Copy and facts live in /content (see lib/content/load.ts).

export type NavItem = {
  label: string;
  href: string;
};

export const site = {
  url: "https://puvinthar-stephen.vercel.app",
  themeColor: "#131211",
} as const;

// Homepage sections in page order. Drives the nav highlight, the section
// counter and the background mood.
export const sections = [
  { id: "top", label: "Intro" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "ai-workflow", label: "AI Workflow" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

export const navItems: readonly NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Interests", href: "#lab" },
];

export function sectionLabel(id: SectionId): string {
  const index = sections.findIndex((section) => section.id === id);
  return `${String(index + 1).padStart(2, "0")} / ${sections[index].label}`;
}
