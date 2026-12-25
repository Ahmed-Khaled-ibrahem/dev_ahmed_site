import { site } from "@/content/site";
import { ButtonLink } from "./button-link";
import { HeroDevices } from "./hero-devices";
import { ArrowRightIcon } from "./icons";

export function Hero() {
  return (
    <section className="overflow-x-clip">
      <div className="page-width pt-16 sm:pt-24 wide:grid wide:h-[40rem] wide:grid-cols-[1.2fr_1fr] wide:items-center wide:gap-x-10 wide:pt-0">
        <div>
          <h1 className="animate-rise">
            <span className="block text-lg font-medium text-muted sm:text-xl">
              {site.name}, mobile developer who also builds IoT products
            </span>
            <span className="display mt-5 block text-5xl sm:text-7xl wide:text-6xl xl:wide:text-[4.6rem]">
              I turn ideas into working products.
            </span>
          </h1>
          <p className="animate-rise mt-7 max-w-xl text-lg text-pretty text-muted sm:text-xl [animation-delay:80ms]">
            Mobile apps, web platforms and connected devices, designed and built
            by one person who understands every part.
          </p>
          <div className="animate-rise mt-9 flex flex-wrap gap-3 [animation-delay:160ms]">
            <ButtonLink href="/#book" look="primary">
              Book a call
              <ArrowRightIcon />
            </ButtonLink>
            <ButtonLink href="/projects">
              See my projects
            </ButtonLink>
          </div>
        </div>
        <div className="hidden wide:block">
          <HeroDevices />
        </div>
      </div>
    </section>
  );
}
