import Image from "next/image";
import type { Project } from "@/lib/projects";

type Screenshot = Project["screenshots"][number];
type FrameProps = { screenshot: Screenshot; eager: boolean };

/** Phone screenshots and posters first, then wide ones. Renders nothing without images. */
export function Screenshots({ screenshots }: { screenshots: Screenshot[] }) {
  if (screenshots.length === 0) return null;

  const tall = screenshots.filter(({ type }) => type !== "wide");
  const wides = screenshots.filter(({ type }) => type === "wide");

  return (
    <section aria-label="Screenshots" className="mt-20 space-y-12">
      {tall.length > 0 && (
        <ul className="flex flex-wrap gap-4 sm:gap-6">
          {tall.map((screenshot, index) => (
            <li key={screenshot.src} className="animate-reveal w-[calc(50%-0.5rem)] sm:w-52">
              {/* The first row (up to 4) is on the first screen on desktop. */}
              {screenshot.type === "poster" ? (
                <Poster screenshot={screenshot} eager={index < 4} />
              ) : (
                <PhoneFrame screenshot={screenshot} eager={index < 4} />
              )}
            </li>
          ))}
        </ul>
      )}
      {wides.map((screenshot, index) => (
        <BrowserFrame
          key={screenshot.src}
          screenshot={screenshot}
          eager={tall.length === 0 && index === 0}
        />
      ))}
    </section>
  );
}

function PhoneFrame({ screenshot, eager }: FrameProps) {
  return (
    <div className="rounded-[2rem] border border-border bg-surface p-2 sm:rounded-[2.25rem]">
      <div className="relative aspect-[9/19.5] overflow-hidden rounded-[1.5rem] sm:rounded-[1.75rem]">
        <Image
          src={screenshot.src}
          alt={screenshot.alt}
          fill
          sizes="(min-width: 640px) 192px, 50vw"
          loading={eager ? "eager" : "lazy"}
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}

/** App store image that already shows a device, so it gets no frame. */
function Poster({ screenshot, eager }: FrameProps) {
  return (
    <div className="relative aspect-[9/19.5] overflow-hidden rounded-3xl border border-border">
      <Image
        src={screenshot.src}
        alt={screenshot.alt}
        fill
        sizes="(min-width: 640px) 208px, 50vw"
        loading={eager ? "eager" : "lazy"}
        className="object-cover object-top"
      />
    </div>
  );
}

function BrowserFrame({ screenshot, eager }: FrameProps) {
  return (
    <div className="animate-reveal overflow-hidden rounded-2xl border border-border bg-surface">
      <div className="flex gap-1.5 border-b border-border px-4 py-3" aria-hidden="true">
        <span className="size-2.5 rounded-full bg-border" />
        <span className="size-2.5 rounded-full bg-border" />
        <span className="size-2.5 rounded-full bg-border" />
      </div>
      {/* 16:10 reserves space while loading; the real image ratio is then used. */}
      <Image
        src={screenshot.src}
        alt={screenshot.alt}
        width={1600}
        height={1000}
        sizes="(min-width: 1024px) 1136px, 100vw"
        loading={eager ? "eager" : "lazy"}
        className="h-auto w-full"
      />
    </div>
  );
}
