import ProjectCard from "./ProjectCard";
import { projects } from "../../data/projects";

export default function Portfolio() {
  return (
    <section
      className="
        rounded-3xl
        border
        border-(--border)
        bg-(--surface)
        p-6
        transition-colors
        duration-300
        md:p-10
      "
    >
      <h1 className="mb-10 text-4xl font-bold">My Projects</h1>

      <p className="mb-10 max-w-2xl text-(--text-secondary)">
        Here are some of the projects I've built using Laravel, React, Tailwind
        CSS, MySQL, and modern web technologies. Each project focuses on clean
        UI, responsive layouts, and real-world functionality.
      </p>

      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
