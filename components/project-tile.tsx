import Link from "next/link";
import type { Project } from "@/lib/projects";
import { ProjectIcon } from "./project-icon";
import { CategoryList } from "./project-meta";

/** Small card used in the "All projects" grid. */
export function ProjectTile({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      prefetch={true}
      className="group flex h-full items-start gap-4 rounded-3xl bg-surface p-5 transition-transform duration-300 ease-settle motion-safe:hover:-translate-y-1"
    >
      <ProjectIcon src={project.icon} size={56} />
      <div className="min-w-0">
        <h3 className="text-lg leading-tight font-bold tracking-tight break-words transition-colors group-hover:text-accent">
          {project.name}
        </h3>
        <p className="mt-1 line-clamp-2 text-muted">{project.tagline}</p>
        <p className="mt-1.5">
          <CategoryList categories={project.categories} />
        </p>
      </div>
    </Link>
  );
}
