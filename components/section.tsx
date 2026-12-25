import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  intro?: string;
  /** Puts the section on a petrol panel. */
  deep?: boolean;
  children: ReactNode;
};

/** A titled block of the home page. */
export function Section({ id, title, intro, deep, children }: SectionProps) {
  const content = (
    <>
      <div className="animate-reveal">
        <h2 id={`${id}-title`} className="display max-w-3xl text-4xl sm:text-5xl lg:text-6xl">
          {title}
        </h2>
        {intro && <p className="mt-5 max-w-xl text-lg text-pretty text-muted">{intro}</p>}
      </div>
      <div className="mt-10 sm:mt-14">{children}</div>
    </>
  );

  if (deep) {
    return (
      <section aria-labelledby={`${id}-title`} className="px-2 pt-20 sm:px-4 sm:pt-24">
        <div
          id={id}
          className="deep-panel mx-auto max-w-[96rem] rounded-[1.75rem] py-16 sm:rounded-[2.25rem] sm:py-24"
        >
          <div className="page-width">{content}</div>
        </div>
      </section>
    );
  }

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="page-width pt-24 sm:pt-36"
    >
      {content}
    </section>
  );
}
