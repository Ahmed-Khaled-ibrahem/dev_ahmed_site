import Link from "next/link";
import { services } from "@/content/services";
import { site } from "@/content/site";

const groups = [
  {
    title: "Site",
    links: [
      { label: "About", url: "/#about" },
      { label: "Projects", url: "/projects" },
      { label: "Reviews", url: "/#reviews" },
      { label: "Contact", url: "/#contact" },
    ],
  },
  {
    title: "Services",
    links: services.map(({ name, slug }) => ({ label: name, url: `/services/${slug}` })),
  },
  { title: "Follow", links: site.socialLinks },
];

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border">
      <div className="page-width grid gap-10 py-14 sm:grid-cols-3 lg:grid-cols-[1.4fr_1fr_1.4fr_1fr]">
        <div className="sm:col-span-3 lg:col-span-1">
          <p className="text-lg font-bold tracking-tight">{site.name}</p>
          <p className="mt-1 max-w-xs text-muted">
            {site.jobTitle} in {site.city}, {site.country}
          </p>
        </div>
        {groups.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <p className="font-semibold">{title}</p>
            <ul className="mt-2">
              {links.map(({ label, url }) => (
                <li key={url}>
                  <Link
                    href={url}
                    className="inline-block py-1.5 text-muted transition-colors hover:text-foreground"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </footer>
  );
}
