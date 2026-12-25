import type { ReactNode } from "react";
import type { Project } from "@/lib/projects";

/** Written sections next to a list of facts. Anything without data is left out. */
export function ProjectDetails({ project }: { project: Project }) {
  const { problem, solution, features, role, year, tech } = project;
  const hasText = Boolean(problem || solution || features.length);
  const hasFacts = Boolean(role || year || tech.length);
  if (!hasText && !hasFacts) return null;

  return (
    <div className="mt-16 flex flex-col gap-12 md:flex-row md:gap-16">
      {hasText && (
        <div className="max-w-prose flex-1 space-y-10">
          {problem && (
            <TextSection title="Problem">
              <p className="whitespace-pre-line">{problem}</p>
            </TextSection>
          )}
          {solution && (
            <TextSection title="Solution">
              <p className="whitespace-pre-line">{solution}</p>
            </TextSection>
          )}
          {features.length > 0 && (
            <TextSection title="Features">
              <ul className="list-disc space-y-2 pl-5 marker:text-accent">
                {features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </TextSection>
          )}
        </div>
      )}
      {hasFacts && (
        <dl className="animate-reveal space-y-6 md:ml-auto md:w-60">
          {role && <Fact label="Role">{role}</Fact>}
          {year && <Fact label="Year">{year}</Fact>}
          {tech.length > 0 && <Fact label="Tech">{tech.join(", ")}</Fact>}
        </dl>
      )}
    </div>
  );
}

function TextSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="animate-reveal">
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
      <div className="mt-3 text-lg text-pretty text-muted">{children}</div>
    </section>
  );
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="mt-1 font-medium">{children}</dd>
    </div>
  );
}
