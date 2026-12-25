"use client";

import Image from "next/image";
import { useState } from "react";

export type Review = {
  name: string;
  source: string;
  text: string;
  lang?: string;
  image?: string;
};

/** All reviews are in the HTML. The wall is cut off until the reader opens it. */
export function Reviews({ reviews }: { reviews: Review[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <div
        id="review-wall"
        className={`relative ${open ? "" : "max-h-[44rem] overflow-hidden [mask-image:linear-gradient(#000_72%,transparent)]"}`}
      >
        <ul className="gap-5 sm:columns-2 lg:columns-3">
          {reviews.map((review) => (
            <li key={review.text} className="mb-5 break-inside-avoid">
              <ReviewCard {...review} />
            </li>
          ))}
        </ul>
      </div>
      {!open && (
        <div className="mt-4 text-center">
          <button
            type="button"
            aria-controls="review-wall"
            aria-expanded={false}
            onClick={() => setOpen(true)}
            className="h-12 rounded-full border border-border bg-surface px-6 font-semibold transition hover:border-muted motion-safe:active:scale-95"
          >
            Show all {reviews.length} reviews
          </button>
        </div>
      )}
    </div>
  );
}

function ReviewCard({ name, source, text, lang, image }: Review) {
  return (
    <figure className="rounded-3xl bg-surface p-6">
      <blockquote lang={lang} dir="auto" className="text-pretty">
        <p className="leading-relaxed">{text}</p>
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        {image ? (
          <Image
            src={image}
            alt=""
            width={44}
            height={44}
            className="size-11 rounded-full object-cover"
          />
        ) : (
          <span
            aria-hidden="true"
            className="grid size-11 place-items-center rounded-full bg-deep font-semibold text-on-deep uppercase"
          >
            {name[0]}
          </span>
        )}
        <span className="min-w-0">
          <span className="block font-semibold break-words">{name}</span>
          <span className="block text-sm text-muted">5 out of 5 on {source}</span>
        </span>
      </figcaption>
    </figure>
  );
}
