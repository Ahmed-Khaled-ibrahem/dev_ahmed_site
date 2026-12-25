import { services, type Service } from "@/content/services";
import { site } from "@/content/site";
import type { Project } from "./projects";

// schema.org data for search engines. It only repeats facts from the content files.
// Reviews are left out on purpose: Google does not show stars for reviews that a
// business publishes about itself.

const absolute = (path: string) => new URL(path, site.url).href;
const homeUrl = absolute("/");
const personId = `${homeUrl}#person`;
const websiteId = `${homeUrl}#website`;

const person = {
  "@type": "Person",
  "@id": personId,
  name: site.name,
  alternateName: site.fullName,
  jobTitle: site.jobTitle,
  description: site.description,
  url: homeUrl,
  image: absolute(site.portrait),
  address: {
    "@type": "PostalAddress",
    addressLocality: site.city,
    addressCountry: site.countryCode,
  },
  knowsAbout: [
    "Flutter",
    "Mobile app development",
    "Web development",
    "Internet of Things",
    "Embedded systems",
    "ESP32",
    "Arduino",
  ],
  sameAs: site.socialLinks.map(({ url }) => url),
};

const website = {
  "@type": "WebSite",
  "@id": websiteId,
  name: site.name,
  alternateName: site.fullName,
  url: homeUrl,
  inLanguage: "en",
  publisher: { "@id": personId },
};

export function homeStructuredData() {
  return graph([
    person,
    website,
    {
      "@type": "ProfilePage",
      "@id": `${homeUrl}#page`,
      url: homeUrl,
      name: site.title,
      description: site.description,
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
    },
    ...services.map(serviceData),
  ]);
}

export function projectListStructuredData(projects: Project[], description: string) {
  const url = absolute("/projects");
  return graph([
    person,
    website,
    {
      "@type": "CollectionPage",
      "@id": `${url}#page`,
      url,
      name: "Projects",
      description,
      isPartOf: { "@id": websiteId },
      about: { "@id": personId },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: projects.length,
        itemListElement: projects.map(({ slug, name }, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name,
          url: absolute(`/projects/${slug}`),
        })),
      },
    },
    breadcrumbs([{ name: "Projects", path: "/projects" }]),
  ]);
}

export function projectStructuredData(project: Project) {
  const path = `/projects/${project.slug}`;
  const url = absolute(path);
  const { appStore, googlePlay, website: projectSite, github } = project.links;
  const systems = [appStore && "iOS", googlePlay && "Android"].filter(Boolean);
  const officialPages = [projectSite, appStore, googlePlay, github].filter(Boolean);

  // JSON.stringify leaves out undefined values, so missing data is not mentioned.
  return graph([
    person,
    website,
    {
      "@type": project.categories.includes("mobile")
        ? "MobileApplication"
        : "WebApplication",
      "@id": `${url}#app`,
      name: project.name,
      headline: project.tagline,
      description: project.description || project.tagline,
      url,
      mainEntityOfPage: url,
      image: absolute(project.cover ?? project.icon),
      screenshot: listOrNothing(project.screenshots.map(({ src }) => absolute(src))),
      operatingSystem: systems.join(", ") || undefined,
      installUrl: appStore ?? googlePlay,
      sameAs: listOrNothing(officialPages),
      featureList: listOrNothing(project.features),
      keywords: listOrNothing(project.tech),
      dateCreated: project.year ? `${project.year}` : undefined,
      creator: { "@id": personId },
    },
    breadcrumbs([
      { name: "Projects", path: "/projects" },
      { name: project.name, path },
    ]),
  ]);
}

export function serviceStructuredData(service: Service) {
  return graph([
    person,
    website,
    serviceData(service),
    breadcrumbs([{ name: service.name, path: `/services/${service.slug}` }]),
  ]);
}

function serviceData(service: Service) {
  const url = absolute(`/services/${service.slug}`);
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.name,
    description: service.description,
    url,
    provider: { "@id": personId },
  };
}

function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map(
      ({ name, path }, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name,
        item: absolute(path),
      }),
    ),
  };
}

function graph(items: object[]) {
  return { "@context": "https://schema.org", "@graph": items };
}

function listOrNothing<T>(items: T[]): T[] | undefined {
  return items.length > 0 ? items : undefined;
}
