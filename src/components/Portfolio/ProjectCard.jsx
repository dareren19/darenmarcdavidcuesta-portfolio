import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

export default function ProjectCard({ project }) {
  return (
    <div
      className="
        group
        overflow-hidden
        rounded-3xl
        border
        border-(--border)
        bg-(--surface)
        transition-all
        duration-300
        hover:-translate-y-2
        hover:shadow-xl
      "
    >
      <div className="overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="h-60 w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      <div className="space-y-5 p-6">
        <span
          className="
            inline-block
            rounded-full
            bg-(--button)
            px-3
            py-1
            text-xs
            font-semibold
            text-(--button-text)
          "
        >
          {project.category}
        </span>

        <h2 className="text-2xl font-bold text-(--text-primary)">
          {project.title}
        </h2>

        <p className="leading-7 text-(--text-secondary)">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="
              flex
              items-center
              gap-2
              rounded-xl
              border
              border-(--border)
              bg-(--card)
              px-4
              py-2
              text-(--text-primary)
              transition-all
              duration-300
              hover:bg-(--button)
              hover:text-(--button-text)
            "
          >
            <FaGithub />
            GitHub
          </a>

          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="
              flex
              items-center
              gap-2
              rounded-xl
              bg-(--button)
              px-4
              py-2
              font-semibold
              text-(--button-text)
              transition-all
              duration-300
              hover:scale-105
            "
          >
            <FaExternalLinkAlt />
            Live Demo
          </a>
        </div>
      </div>
    </div>
  );
}
