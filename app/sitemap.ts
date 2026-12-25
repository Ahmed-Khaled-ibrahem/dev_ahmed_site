import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { getProjects } from "@/lib/projects";

// No lastModified: the build has no reliable date for when a page changed.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, images: [`${site.url}${site.portrait}`] },
    { url: `${site.url}/projects` },
    ...services.map(({ slug }) => ({ url: `${site.url}/services/${slug}` })),
    ...getProjects().map(({ slug, cover, screenshots }) => ({
      url: `${site.url}/projects/${slug}`,
      // Lets image search find the screenshots.
      images: [cover, ...screenshots.map(({ src }) => src)].flatMap((src) =>
        src ? [`${site.url}${src}`] : [],
      ),
    })),
  ];
}
