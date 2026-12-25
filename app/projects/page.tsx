import type { Metadata } from "next";
import { CountUp } from "@/components/count-up";
import { JsonLd } from "@/components/json-ld";
import { PageTransition } from "@/components/page-transition";
import { ProjectBrowser } from "@/components/project-browser";
import { ProjectCard } from "@/components/project-card";
import { ProjectTile } from "@/components/project-tile";
import { pageMetadata } from "@/lib/metadata";
import { getProjects } from "@/lib/projects";
import { projectListStructuredData } from "@/lib/structured-data";

const description =
  "Mobile apps, websites and IoT projects by Flutter and embedded systems engineer Ahmed Khaled, with screenshots, features, tech used and links to try them.";

// Filtered views (/projects?category=…) all point search engines to this address.
export const metadata: Metadata = pageMetadata({
  path: "/projects",
  title: "Flutter, Web and IoT Projects",
  description,
});

export default function ProjectsPage() {
  const projects = getProjects();

  return (
    <PageTransition>
      <JsonLd data={projectListStructuredData(projects, description)} />
      <div className="page-width">
        <header className="animate-rise pt-14 pb-10 sm:pt-24 sm:pb-14">
          <h1 className="display max-w-4xl text-[2.7rem] sm:text-6xl lg:text-7xl">
            Mobile apps, websites and connected devices
          </h1>
          <p className="mt-6 max-w-xl text-lg text-pretty text-muted sm:text-xl">
            Each project has its screenshots, the problem it solves and how I built it.
          </p>
          {/* Counted from the project files. */}
          <dl className="mt-9 flex flex-col-reverse">
            <dt className="mt-1 text-muted">
              {projects.length === 1 ? "Project" : "Projects"}
            </dt>
            <dd className="display text-4xl tabular-nums sm:text-5xl">
              <CountUp value={projects.length} suffix="" />
            </dd>
          </dl>
        </header>
        {/* Cards are rendered here on the server; the browser only shows or hides them. */}
        <ProjectBrowser
          featured={projects
            .filter(({ featured }) => featured)
            .map((project, index) => ({
              slug: project.slug,
              categories: project.categories,
              card: <ProjectCard project={project} eager={index < 2} />,
            }))}
          all={projects.map((project) => ({
            slug: project.slug,
            categories: project.categories,
            card: <ProjectTile project={project} />,
          }))}
        />
      </div>
    </PageTransition>
  );
}
