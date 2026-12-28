import { RiArrowRightUpLongFill } from "react-icons/ri";
import {
  projectsData,
  type ProjectItem,
} from "@/components/data/projects-data";

interface ProjectsProps {
  items?: ProjectItem[];
}

const Projects = ({ items = projectsData }: ProjectsProps) => {
  if (items.length === 0) return null;

  return (
    <section
      aria-labelledby="projects-heading"
      className="mx-auto w-full max-w-2xl px-4 sm:px-6"
    >
      <div className="border-b-[0.5px] border-(--border)">
        <div className="flex flex-col space-y-8 py-14">
          <div className="space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-(--text-h)">
              Selected Works
            </p>

            <h2
              id="projects-heading"
              className="text-2xl font-bold tracking-[-0.055em] text-(--accent) sm:text-[1.55rem]"
            >
              Projects
            </h2>
          </div>

          <ul className="grid grid-cols-1 gap-4">
            {items.map((project) => (
              <li key={project.id}>
                <article className="group flex flex-col justify-between gap-5 border border-(--border) p-5 transition-colors duration-200 hover:border-(--text-h) motion-reduce:transition-none">
                  <div className="space-y-2.5">
                    <h3 className="text-base font-semibold tracking-[-0.02em] text-(--accent) transition-colors duration-200 group-hover:text-(--text-h) motion-reduce:transition-none">
                      {project.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-(--text)">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <ul
                      aria-label={`${project.title} technology stack`}
                      className="flex flex-wrap gap-2"
                    >
                      {project.techStack.map((tech) => (
                        <li
                          key={tech}
                          className="border border-(--border) px-2 py-1 text-[11px] font-medium text-(--text)"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    {project.links.length > 0 && (
                      <div className="flex flex-wrap items-center gap-4">
                        {project.links.map((link) => (
                          <a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-11 items-center gap-1 py-2 text-xs font-bold text-(--accent) transition-colors duration-200 hover:text-(--text-h) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--text-h) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg) rounded-xs motion-reduce:transition-none"
                          >
                            <span className="underline underline-offset-6 decoration-(--accent)">
                              {link.label}
                            </span>
                            <span className="sr-only"> (opens in a new tab)</span>
                            <RiArrowRightUpLongFill
                              className="text-xs"
                              aria-hidden="true"
                            />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Projects;
