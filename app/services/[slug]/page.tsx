import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/button-link";
import { ArrowRightIcon, CheckIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageTransition } from "@/components/page-transition";
import { ProjectCard } from "@/components/project-card";
import { getService, services } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";
import { getProjects } from "@/lib/projects";
import { serviceStructuredData } from "@/lib/structured-data";

// See app/projects/[slug]/page.tsx.
export const instant = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return { title: "Page not found", robots: { index: false } };

  return pageMetadata({
    path: `/services/${service.slug}`,
    title: service.title,
    description: service.description,
  });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const projects = getProjects().filter(({ categories }) =>
    categories.includes(service.category),
  );
  // Tools used in several of these projects come first.
  const allTech = projects.flatMap((project) => project.tech);
  const uses = (name: string) => allTech.filter((other) => other === name).length;
  const tech = [...new Set(allTech)].sort((a, b) => uses(b) - uses(a));

  return (
    <PageTransition>
      <JsonLd data={serviceStructuredData(service)} />
      <article className="page-width pt-14 sm:pt-24">
        <header className="animate-rise">
          <h1 className="display max-w-4xl text-[2.7rem] sm:text-6xl lg:text-7xl">
            {service.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-pretty text-muted sm:text-xl">
            {service.intro}
          </p>
          <ul className="mt-7 flex flex-wrap gap-x-7 gap-y-2 font-medium">
            {service.points.map((point) => (
              <li key={point} className="flex items-center gap-2">
                <CheckIcon />
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/#book" look="primary">
              Book a call
              <ArrowRightIcon />
            </ButtonLink>
            <ButtonLink href="/#process">How I work</ButtonLink>
          </div>
        </header>

        <div className="mt-20 grid gap-x-16 gap-y-12 sm:mt-28 md:grid-cols-2">
          {service.sections.map(({ title, text }) => (
            <section key={title} className="animate-reveal">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
              <p className="mt-3 max-w-prose text-lg text-pretty text-muted">{text}</p>
            </section>
          ))}
        </div>

        <section className="mt-24 sm:mt-32">
          <h2 className="display animate-reveal text-4xl sm:text-5xl">Related projects</h2>
          <p className="animate-reveal mt-4 max-w-2xl text-lg text-pretty text-muted">
            Built with {tech.slice(0, 6).join(", ")} and more.
          </p>
          <ul className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {projects.map((project) => (
              <li key={project.slug} className="animate-reveal">
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        </section>

        <nav aria-label="Other services" className="mt-24 border-t border-border pt-8">
          <h2 className="text-xl font-bold tracking-tight">Other services</h2>
          <ul className="mt-3">
            {services
              .filter((other) => other.slug !== slug)
              .map((other) => (
                <li key={other.slug}>
                  <Link
                    href={`/services/${other.slug}`}
                    className="group inline-flex items-center gap-2 py-2 text-lg font-medium transition-colors hover:text-accent"
                  >
                    {other.name}
                    <ArrowRightIcon />
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
      </article>
    </PageTransition>
  );
}
