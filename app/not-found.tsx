import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="page-width animate-rise py-24 sm:py-36">
      <p className="font-medium text-muted">404</p>
      <h1 className="display mt-3 text-4xl sm:text-6xl">There is no page here.</h1>
      <p className="mt-5 max-w-prose text-lg text-muted">
        The link may be old, or the page may have moved.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/" look="primary">
          Go to the home page
        </ButtonLink>
        <ButtonLink href="/projects">See all projects</ButtonLink>
      </div>
    </div>
  );
}
