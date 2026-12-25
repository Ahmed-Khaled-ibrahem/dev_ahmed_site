import type { Metadata } from "next";
import { site } from "@/content/site";
import type { Project } from "./projects";

// Search results cut descriptions at about this length.
const MAX_DESCRIPTION_LENGTH = 160;

type PageMetadataOptions = {
  /** Path of the page, which becomes its canonical address. */
  path: string;
  title: string;
  description: string;
  /** Preview image. Defaults to the site image. */
  image?: { url: string; alt: string };
};

/** Title, description, canonical address and link previews for one page. */
export function pageMetadata({
  path,
  title,
  description,
  image = { url: "/og.png", alt: `${site.name}, ${site.jobTitle.toLowerCase()}` },
}: PageMetadataOptions): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: site.name,
      url: path,
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

/** The project's description, plus its main tech when there is room for it. */
export function projectDescription({ description, tagline, tech }: Project): string {
  const text = (description || tagline).replace(/\s+/g, " ");
  if (tech.length === 0) return text;

  const sentence = /[.!?]$/.test(text) ? text : `${text}.`;
  const withTech = `${sentence} Built with ${tech.slice(0, 3).join(", ")}.`;
  return withTech.length <= MAX_DESCRIPTION_LENGTH ? withTech : text;
}
