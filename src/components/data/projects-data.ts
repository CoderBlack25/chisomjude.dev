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

export const projectsData: ProjectItem[] = [
  {
    id: "devpulse-analytics",
    title: "DevPulse Analytics",
    description:
      "A lightweight developer activity dashboard that aggregates repository commits, pull request velocity, and deployment health into a single real-time workspace.",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Node.js"],
    links: [
      {
        label: "Live Demo",
        href: "https://example.com/devpulse",
      },
      {
        label: "Source",
        href: "https://github.com/example/devpulse-analytics",
      },
    ],
  },
];
