import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { PageTransition } from "@/components/page-transition";
import { ProjectDetails } from "@/components/project-details";
import { ProjectHeader } from "@/components/project-header";
import { ProjectPager } from "@/components/project-pager";
import { Screenshots } from "@/components/screenshots";
import { pageMetadata, projectDescription } from "@/lib/metadata";
import { getNeighbours, getProject, getProjects } from "@/lib/projects";
import { projectStructuredData } from "@/lib/structured-data";

// The whole page depends on the slug, so there is no shared shell to show first.
// Links to it use prefetch={true} instead, which loads the full static page early.
export const instant = false;

export function generateStaticParams() {
  return getProjects().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  // The page below shows the 404 page; this only gives the tab its title.
  if (!project) return { title: "Page not found", robots: { index: false } };

  // The tagline says what the project is, for people who do not know its name.
  const title = `${project.name}: ${project.tagline}`;
  return pageMetadata({
    path: `/projects/${project.slug}`,
    title,
    description: projectDescription(project),
    image: project.cover ? { url: project.cover, alt: title } : undefined,
  });
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <PageTransition>
      <article className="page-width pt-6 sm:pt-10">
        <JsonLd data={projectStructuredData(project)} />
        <ProjectHeader project={project} />
        <ProjectDetails project={project} />
        <Screenshots screenshots={project.screenshots} />
        <ProjectPager {...getNeighbours(slug)} />
      </article>
    </PageTransition>
  );
}
