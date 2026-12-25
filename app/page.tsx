import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookingCalendar } from "@/components/booking-calendar";
import { ButtonLink } from "@/components/button-link";
import { CountUp } from "@/components/count-up";
import { Hero } from "@/components/hero";
import { ArrowRightIcon, CheckIcon, DownloadIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageTransition } from "@/components/page-transition";
import { ProjectCard } from "@/components/project-card";
import { ProjectIcon } from "@/components/project-icon";
import { Reviews } from "@/components/reviews";
import { ScrollTrace } from "@/components/scroll-trace";
import { Section } from "@/components/section";
import { about, badges, career, process, reasons, stats } from "@/content/profile";
import reviews from "@/content/reviews.json";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { getProjects } from "@/lib/projects";
import { homeStructuredData } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: site.title,
  description: site.description,
});

export default function HomePage() {
  return (
    <PageTransition>
      <JsonLd data={homeStructuredData()} />
      <Hero />
      <About />
      <Projects />
      <Services />
      <ReviewWall />
      <Career />
      <Workflow />
      <Contact />
    </PageTransition>
  );
}

function About() {
  return (
    <Section id="about" title="The engineer behind the screen" deep>
      <div className="grid items-center gap-12 md:grid-cols-[auto_1fr] lg:gap-24">
        <div className="animate-reveal relative mx-auto aspect-[2/3] w-60 overflow-hidden rounded-full lg:w-80">
          <Image
            src={site.portrait}
            alt="Ahmed Khaled in a navy suit and red tie"
            fill
            sizes="(min-width: 1024px) 480px, 360px"
            className="object-cover object-[45%_0%]"
          />
        </div>
        <div>
          <p className="animate-reveal max-w-prose text-lg leading-relaxed text-pretty sm:text-xl sm:leading-relaxed">
            {about}
          </p>
          <dl className="mt-10 grid grid-cols-3 gap-6 sm:mt-12">
            {stats.map(({ value, suffix, label }) => (
              <div key={label} className="animate-reveal flex flex-col-reverse justify-end">
                <dt className="mt-1 text-deep-muted">{label}</dt>
                <dd className="display text-4xl tabular-nums sm:text-5xl">
                  <CountUp value={value} suffix={suffix} />
                </dd>
              </div>
            ))}
          </dl>
          <div className="animate-reveal mt-10">
            <ButtonLink href={site.cv} look="light" download>
              Download my CV
              <DownloadIcon />
            </ButtonLink>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Projects() {
  const projects = getProjects();
  const shown = projects.filter(({ featured }) => featured).slice(0, 4);
  const others = projects.filter((project) => !shown.includes(project));

  return (
    <Section
      id="projects"
      title="Recent projects"
      intro="Mobile apps, websites and IoT projects, with screenshots and the story behind each one."
    >
      <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2">
        {shown.map((project) => (
          <li key={project.slug} className="animate-reveal md:even:translate-y-16">
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
      <Link
        href="/projects"
        className="group animate-reveal mt-14 flex items-center gap-5 rounded-3xl bg-surface p-5 sm:gap-7 sm:p-7 md:mt-32"
      >
        {others.length > 0 && (
          <span className="hidden -space-x-4 sm:flex">
            {others.slice(0, 3).map(({ slug, icon }) => (
              <ProjectIcon key={slug} src={icon} size={64} />
            ))}
          </span>
        )}
        <span className="min-w-0 flex-1">
          <span className="block text-xl font-bold tracking-tight transition-colors group-hover:text-accent sm:text-2xl">
            See all {projects.length} projects
          </span>
          {others.length > 0 && (
            <span className="mt-1 block text-pretty text-muted">
              Including {others.slice(0, 3).map(({ name }) => name).join(", ")}
            </span>
          )}
        </span>
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-accent-fill text-on-accent">
          <ArrowRightIcon />
        </span>
      </Link>
    </Section>
  );
}

function Services() {
  return (
    <Section id="services" title="What I can build for you">
      <ul className="border-t border-border">
        {services.map(({ slug, name, summary, points }) => (
          <li key={slug} className="animate-reveal border-b border-border">
            <Link
              href={`/services/${slug}`}
              className="group grid gap-x-10 gap-y-5 py-9 md:grid-cols-[1.3fr_1fr_auto] md:items-center"
            >
              <div>
                <h3 className="display text-2xl transition-colors group-hover:text-accent sm:text-3xl">
                  {name}
                </h3>
                <p className="mt-3 max-w-md text-lg text-pretty text-muted">{summary}</p>
              </div>
              <ul className="space-y-2">
                {points.map((point) => (
                  <li key={point} className="flex items-center gap-2.5">
                    <CheckIcon />
                    {point}
                  </li>
                ))}
              </ul>
              <span className="hidden size-12 place-items-center rounded-full border border-border transition-colors group-hover:border-transparent group-hover:bg-accent-fill group-hover:text-on-accent md:grid">
                <ArrowRightIcon />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-16 grid gap-10 md:grid-cols-3">
        {reasons.map(({ title, text }) => (
          <div key={title} className="animate-reveal">
            <h3 className="text-xl font-bold tracking-tight">{title}</h3>
            <p className="mt-2 text-pretty text-muted">{text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Career() {
  return (
    <Section id="career" title="Career and certificates">
      <div className="grid gap-16 lg:grid-cols-[1.35fr_1fr] lg:gap-24">
        <ScrollTrace>
          <ol className="space-y-12">
            {career.map(({ year, place, role, kind, text }) => (
              <li key={place} className="animate-reveal relative pl-10">
                <span
                  aria-hidden="true"
                  className="absolute top-2 left-0 size-3 rounded-full bg-accent-fill ring-4 ring-background"
                />
                <p className="font-semibold text-accent">{year}</p>
                <h3 className="mt-1 text-2xl font-bold tracking-tight">{place}</h3>
                <p className="mt-1 font-medium">
                  {role} <span className="text-muted">({kind})</span>
                </p>
                <p className="mt-3 max-w-prose text-pretty text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </ScrollTrace>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h3 className="text-2xl font-bold tracking-tight">Awards and badges</h3>
          <p className="mt-2 text-muted">
            IBM credentials, listed on{" "}
            <a
              href="https://www.credly.com/users/ahmed-khaled-ibrahem"
              className="font-medium text-foreground underline underline-offset-4 hover:text-accent"
            >
              my Credly profile
            </a>
            .
          </p>
          <ul className="mt-7 grid grid-cols-4 gap-4 sm:grid-cols-6 lg:grid-cols-4">
            {badges.map(({ file, name }) => (
              <li key={file} className="animate-reveal">
                <Image
                  src={`/badges/${file}`}
                  alt={`IBM badge: ${name}`}
                  title={name}
                  width={120}
                  height={120}
                  className="w-full transition-transform duration-300 ease-settle motion-safe:hover:scale-110"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

function ReviewWall() {
  return (
    <Section
      id="reviews"
      title="What clients say"
      intro="Reviews from clients on Fiverr, LinkedIn and Khamsat."
    >
      <Reviews reviews={reviews} />
    </Section>
  );
}

function Workflow() {
  return (
    <Section
      id="process"
      title="How we will work together"
      intro="A simple, transparent process, so you always know what’s happening."
    >
      <ol className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-6">
        {process.map(({ title, text }, index) => (
          <li
            key={title}
            className={`animate-reveal border-t-2 border-foreground pt-5 ${index < 3 ? "lg:col-span-2" : "lg:col-span-3"}`}
          >
            <h3 className="text-xl font-bold tracking-tight">
              {index + 1}. {title}
            </h3>
            <p className="mt-2 max-w-md text-pretty text-muted">{text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Contact() {
  const whatsappUrl = `${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`;
  const ways = [
    { label: "Email", text: site.email, url: `mailto:${site.email}` },
    { label: "WhatsApp", text: "Send a message", url: whatsappUrl },
    { label: "Telegram", text: "Send a message", url: site.telegram },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="px-2 pt-24 sm:px-4 sm:pt-36">
      <div className="deep-panel mx-auto max-w-[96rem] rounded-[1.75rem] py-16 sm:rounded-[2.25rem] sm:py-24">
        <div className="page-width">
          <h2 id="contact-title" className="display max-w-4xl text-4xl sm:text-6xl lg:text-7xl">
            Let’s turn your idea into reality
          </h2>
          <ul className="mt-12 grid gap-x-10 border-t border-deep-border md:grid-cols-[1.6fr_1fr_1fr]">
            {ways.map(({ label, text, url }) => (
              <li key={label} className="border-b border-deep-border md:border-0">
                <a href={url} className="group block py-6">
                  <span className="block text-deep-muted">{label}</span>
                  <span className="mt-1 flex items-center gap-2 text-lg font-semibold break-all sm:text-xl">
                    {text}
                    <ArrowRightIcon />
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div id="book" className="mt-12 rounded-3xl bg-background p-4 text-foreground sm:p-8">
            <h3 className="px-2 pt-2 text-2xl font-bold tracking-tight">
              Book a 30-minute call
            </h3>
            <p className="mt-1 mb-6 px-2 text-muted">
              Pick a time that suits you, or{" "}
              <a
                href={`https://cal.com/${site.calLink}`}
                className="font-medium text-foreground underline underline-offset-4 hover:text-accent"
              >
                open the calendar in a new page
              </a>
              .
            </p>
            <BookingCalendar />
          </div>
        </div>
      </div>
    </section>
  );
}
