import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  intro?: string;
  children: ReactNode;
};

/** A titled block of the home page. */
export function Section({ id, title, intro, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="page-width pt-24 sm:pt-36"
    >
      <div className="animate-reveal">
        <h2 id={`${id}-title`} className="display max-w-3xl text-4xl sm:text-5xl lg:text-6xl">
          {title}
        </h2>
        {intro && <p className="mt-5 max-w-xl text-lg text-pretty text-muted">{intro}</p>}
      </div>
      <div className="mt-10 sm:mt-14">{children}</div>
    </section>
  );
}
