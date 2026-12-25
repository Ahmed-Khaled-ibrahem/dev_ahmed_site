import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { linkKinds, linkLabels } from "@/lib/project-labels";
import type { Project } from "@/lib/projects";
import { ButtonLink } from "./button-link";
import { ArrowLeftIcon } from "./icons";
import { ProjectIcon } from "./project-icon";
import { CategoryList, StatusBadge } from "./project-meta";

export function ProjectHeader({ project }: { project: Project }) {
  const links = linkKinds.flatMap((kind) => {
    const url = project.links[kind];
    return url ? [{ label: linkLabels[kind], url }] : [];
  });

  return (
    <header>
      <Link
        href="/projects"
        className="group inline-flex items-center gap-2 py-2 font-medium text-muted transition-colors hover:text-foreground"
      >
        <ArrowLeftIcon />
        All projects
      </Link>

      <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
        <ProjectIcon src={project.icon} size={104} eager />
        <div className="min-w-0">
          <h1 className="display text-4xl break-words sm:text-6xl">{project.name}</h1>
          <p className="mt-3 text-lg text-pretty text-muted sm:text-xl">
            {project.tagline}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
            <StatusBadge status={project.status} />
            <CategoryList categories={project.categories} />
          </div>
        </div>
      </div>

      {project.cover && (
        <ViewTransition name={`cover-${project.slug}`} share="cover" default="none">
          <div className="relative mt-10 aspect-[1200/630] overflow-hidden rounded-3xl bg-border">
            <Image
              src={project.cover}
              alt={`${project.name}: ${project.tagline}`}
              fill
              preload
              sizes="(min-width: 1216px) 1136px, 92vw"
              className="object-cover"
            />
          </div>
        </ViewTransition>
      )}

      <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-start md:justify-between md:gap-16">
        {project.description && (
          <p className="max-w-prose text-xl text-pretty whitespace-pre-line sm:text-2xl">
            {project.description}
          </p>
        )}
        {links.length > 0 && (
          <ul className="flex shrink-0 flex-wrap gap-3 md:max-w-80 md:justify-end">
            {links.map(({ label, url }, index) => (
              <li key={label}>
                <ButtonLink href={url} look={index === 0 ? "primary" : "plain"}>
                  {label}
                </ButtonLink>
              </li>
            ))}
          </ul>
        )}
      </div>
    </header>
  );
}
