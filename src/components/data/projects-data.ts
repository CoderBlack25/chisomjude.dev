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
  {
    id: "streakly",
    title: "Streakly",
    description:
      "A habit tracker that makes consistency visible, with a streak and a 12-month heatmap for every habit. Set daily or weekly goals, switch between light and dark themes, and export your history to CSV. Everything stays in your browser.",
    techStack: ["React", "TypeScript", "CSS Modules", "Zustand", "IndexedDB", "Vitest"],
    links: [
      {
        label: "Live Demo",
        href: "https://streakly-mu-ten.vercel.app",
      },
      {
        label: "Source",
        href: "https://github.com/CoderBlack25/streakly",
      },
    ],
  },
];
