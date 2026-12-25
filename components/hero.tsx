import { site } from "@/content/site";
import { ButtonLink } from "./button-link";
import { ArrowRightIcon, StarIcon } from "./icons";

export function Hero() {
  return (
    <section className="page-width flex flex-col items-center pt-16 text-center sm:pt-24 lg:pt-28">
      <h1 className="animate-rise">
        <span className="display mx-auto block max-w-5xl text-[3.25rem] sm:text-7xl lg:text-8xl">
          I turn ideas into working products.
        </span>{" "}
        <span className="mt-8 block text-3xl font-bold tracking-tight text-accent sm:text-4xl">
          {site.name}
        </span>
      </h1>
      <p className="animate-rise mt-5 max-w-2xl text-lg text-balance text-muted sm:text-xl [animation-delay:80ms]">
        Mobile developer who also builds IoT products. Apps, web platforms and
        connected devices, designed and built by one person who understands
        every part.
      </p>
      <div className="animate-rise mt-9 flex flex-wrap justify-center gap-3 [animation-delay:160ms]">
        <ButtonLink href="/#book" look="primary">
          Book a call
          <ArrowRightIcon />
        </ButtonLink>
        <ButtonLink href="/projects">See my projects</ButtonLink>
      </div>
      <a
        href="#reviews"
        className="animate-rise group mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 py-2 [animation-delay:240ms]"
      >
        <span className="flex gap-0.5 text-amber-500" aria-hidden="true">
          {[1, 2, 3, 4, 5].map((star) => (
            <StarIcon key={star} />
          ))}
        </span>
        <span className="font-bold">5.0 stars</span>
        <span className="text-muted underline-offset-4 group-hover:underline">
          Top-rated client experiences
        </span>
      </a>
    </section>
  );
}
