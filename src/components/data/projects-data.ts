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
export const projectsData: ProjectItem[] = [];
