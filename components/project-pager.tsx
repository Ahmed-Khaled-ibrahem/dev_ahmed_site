import Link from "next/link";
import type { Project } from "@/lib/projects";
import { ArrowLeftIcon, ArrowRightIcon } from "./icons";

type ProjectPagerProps = { previous?: Project; next?: Project };

export function ProjectPager({ previous, next }: ProjectPagerProps) {
  if (!previous && !next) return null;

  const linkStyle =
    "group flex min-w-0 items-center gap-3 py-2 transition-colors hover:text-accent";

  return (
    <nav
      aria-label="More projects"
      className="animate-reveal mt-20 flex justify-between gap-6 border-t border-border pt-8"
    >
      {previous && (
        <Link href={`/projects/${previous.slug}`} prefetch={true} className={linkStyle}>
          <ArrowLeftIcon />
          <span className="min-w-0">
            <span className="block text-sm text-muted">Previous</span>
            <span className="block font-semibold break-words">{previous.name}</span>
          </span>
        </Link>
      )}
      {next && (
        <Link
          href={`/projects/${next.slug}`}
          prefetch={true}
          className={`${linkStyle} ml-auto text-right`}
        >
          <span className="min-w-0">
            <span className="block text-sm text-muted">Next</span>
            <span className="block font-semibold break-words">{next.name}</span>
          </span>
          <ArrowRightIcon />
        </Link>
      )}
    </nav>
  );
}
