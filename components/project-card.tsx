import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import type { Project } from "@/lib/projects";
import { ProjectIcon } from "./project-icon";
import { CategoryList, StatusBadge } from "./project-meta";

type ProjectCardProps = { project: Project; eager?: boolean };

/** The cover grows into the project page when the card is opened. */
export function ProjectCard({ project, eager }: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.slug}`} prefetch={true} className="group block">
      <ViewTransition name={`cover-${project.slug}`} share="cover" default="none">
        <div className="relative aspect-[1200/630] overflow-hidden rounded-3xl bg-border">
          <Image
            src={project.cover ?? project.icon}
            alt=""
            fill
            sizes="(min-width: 1216px) 556px, (min-width: 768px) 46vw, 92vw"
            loading={eager ? "eager" : "lazy"}
            className="object-cover transition-transform duration-700 ease-settle motion-safe:group-hover:scale-[1.05]"
          />
        </div>
      </ViewTransition>
      <div className="mt-5 flex items-start gap-4">
        <ProjectIcon src={project.icon} size={56} eager={eager} />
        <div className="min-w-0">
          <h3 className="text-2xl leading-tight font-bold tracking-tight break-words transition-colors group-hover:text-accent">
            {project.name}
          </h3>
          <p className="mt-1 text-pretty text-muted">{project.tagline}</p>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
            <StatusBadge status={project.status} />
            <CategoryList categories={project.categories} />
          </div>
        </div>
      </div>
    </Link>
  );
}
