"use client";

import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { useSearchParams } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { categories, categoryLabels, type Category } from "@/lib/project-labels";

type Item = { slug: string; categories: Category[]; card: ReactNode };
type Filter = Category | "all";

type ProjectBrowserProps = { featured: Item[]; all: Item[] };

/**
 * Filter bar plus the featured and full project lists. The query string is only known
 * in the browser, so the static HTML holds every project and the filter is applied
 * after loading.
 */
export function ProjectBrowser(props: ProjectBrowserProps) {
  return (
    <Suspense fallback={<ProjectLists {...props} filter="all" />}>
      <FilteredProjectLists {...props} />
    </Suspense>
  );
}

function FilteredProjectLists(props: ProjectBrowserProps) {
  const requested = useSearchParams().get("category");
  // Unknown or unused categories in the URL fall back to "all".
  const filter = usedCategories(props.all).find((id) => id === requested) ?? "all";
  return <ProjectLists {...props} filter={filter} />;
}

function ProjectLists({ featured, all, filter }: ProjectBrowserProps & { filter: Filter }) {
  const matches = (item: Item) =>
    filter === "all" || item.categories.includes(filter);
  const visibleFeatured = featured.filter(matches);
  const visibleAll = all.filter(matches);

  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ type: "spring", stiffness: 260, damping: 32 }}
    >
      <FilterBar options={["all", ...usedCategories(all)]} selected={filter} />
      <p role="status" className="sr-only">
        {`Showing ${visibleAll.length} of ${all.length} projects`}
      </p>

      {visibleFeatured.length > 0 && (
        <section aria-labelledby="featured" className="mt-12">
          <h2 id="featured" className="display text-3xl sm:text-4xl">
            Featured
          </h2>
          <CardGrid
            items={visibleFeatured}
            className="mt-7 grid gap-x-8 gap-y-14 md:grid-cols-2"
          />
        </section>
      )}

      <section aria-labelledby="all-projects" className="mt-24">
        <h2 id="all-projects" className="display text-3xl sm:text-4xl">
          All projects
        </h2>
        <CardGrid
          items={visibleAll}
          className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        />
      </section>
    </MotionConfig>
  );
}

/** Cards glide to their new place when the filter changes. */
function CardGrid({ items, className }: { items: Item[]; className: string }) {
  return (
    <ul className={`relative ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        {items.map(({ slug, card }) => (
          <motion.li
            key={slug}
            layout="position"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.18 } }}
          >
            {card}
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}

function FilterBar({ options, selected }: { options: Filter[]; selected: Filter }) {
  const select = (filter: Filter) => {
    if (filter === selected) return;
    // Updates the URL without asking the server for the page again.
    window.history.pushState(
      null,
      "",
      filter === "all" ? "/projects" : `/projects?category=${filter}`,
    );
  };

  return (
    <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-1">
      {options.map((filter) => (
        <button
          key={filter}
          type="button"
          aria-pressed={filter === selected}
          onClick={() => select(filter)}
          className="relative h-11 rounded-full px-5 font-semibold text-muted transition-colors hover:text-foreground aria-pressed:text-background"
        >
          {filter === selected && (
            <motion.span
              layoutId="active-filter"
              className="absolute inset-0 rounded-full bg-foreground"
            />
          )}
          <span className="relative">
            {filter === "all" ? "All" : categoryLabels[filter]}
          </span>
        </button>
      ))}
    </div>
  );
}

/** Categories that have at least one project, so no filter leads to an empty list. */
function usedCategories(items: Item[]): Category[] {
  return categories.filter((id) =>
    items.some((item) => item.categories.includes(id)),
  );
}
