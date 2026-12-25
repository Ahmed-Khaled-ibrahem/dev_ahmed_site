import { site } from "@/content/site";
import { ButtonLink } from "./button-link";
import { HeroDevices } from "./hero-devices";
import { ArrowRightIcon } from "./icons";

export function Hero() {
  return (
    <section className="px-2 sm:px-4">
      <div className="deep-panel relative mx-auto max-w-[96rem] overflow-hidden rounded-[1.75rem] sm:rounded-[2.25rem]">
        <div className="page-width py-20 sm:py-28 wide:grid wide:h-[43rem] wide:grid-cols-[1.2fr_1fr] wide:items-center wide:gap-x-10 wide:py-0">
          <div>
            <h1 className="animate-rise">
              <span className="block text-lg font-medium text-deep-muted sm:text-xl">
                {site.name}, Flutter developer who also builds IoT products
              </span>
              <span className="display mt-5 block text-5xl sm:text-7xl wide:text-6xl xl:wide:text-[4.6rem]">
                I turn ideas into working products.
              </span>
            </h1>
            <p className="animate-rise mt-7 max-w-xl text-lg text-pretty text-deep-muted sm:text-xl [animation-delay:80ms]">
              Mobile apps, web platforms and connected devices, designed and built
              by one person who understands every part.
            </p>
            <div className="animate-rise mt-9 flex flex-wrap gap-3 [animation-delay:160ms]">
              <ButtonLink href="/#book" look="light">
                Book a call
                <ArrowRightIcon />
              </ButtonLink>
              <ButtonLink href="/projects" look="deep">
                See my projects
              </ButtonLink>
            </div>
          </div>
          <div className="hidden wide:block">
            <HeroDevices />
          </div>
        </div>
      </div>
    </section>
  );
}
