export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  links: ProjectLink[];
}

// The Projects section stays hidden while this list is empty.
export const projectsData: ProjectItem[] = [
  {
    id: "runnel",
    title: "Runnel",
    description:
      "A personal finance dashboard that runs entirely in your browser, with no server or sign-up. Import transactions from CSV, set monthly budgets, spot recurring payments, and see where your money goes each month.",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Zustand", "IndexedDB", "Vitest"],
    links: [
      {
        label: "Live Demo",
        href: "https://runnel-beta.vercel.app",
      },
      {
        label: "Source",
        href: "https://github.com/CoderBlack25/runnel",
      },
    ],
  },
];
