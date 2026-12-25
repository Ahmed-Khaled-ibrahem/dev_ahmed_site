import Link from "next/link";
import type { ReactNode } from "react";

const looks = {
  /** Filled red. Use it for one main action per group. */
  primary: "border-transparent bg-accent-fill text-on-accent hover:brightness-110",
  plain: "border-border bg-surface hover:border-muted",
  /** For use on the petrol panels. */
  deep: "border-deep-border hover:border-on-deep hover:bg-white/10",
  light: "border-transparent bg-on-deep text-[#00304f] hover:bg-white",
};

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  look?: keyof typeof looks;
  small?: boolean;
  /** Saves the linked file instead of opening it. */
  download?: boolean;
};

/** A link that looks like a button. */
export function ButtonLink({
  href,
  children,
  look = "plain",
  small,
  download,
}: ButtonLinkProps) {
  const size = small ? "h-10 px-4 text-sm" : "h-12 px-6";
  const className = `group inline-flex items-center gap-2 rounded-full border font-semibold whitespace-nowrap transition duration-200 motion-safe:active:scale-95 ${looks[look]} ${size}`;

  // Files are not pages, so they must not go through the router.
  if (download) {
    return (
      <a href={href} download className={className}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
