"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef, type ReactNode } from "react";

/** A vertical line next to a list that fills up while the reader scrolls past it. */
export function ScrollTrace({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 65%", "end 65%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  return (
    <div ref={ref} className="relative">
      <div
        aria-hidden="true"
        className="absolute top-2 bottom-0 left-[5px] w-0.5 rounded-full bg-border"
      >
        <motion.div
          className="size-full origin-top rounded-full bg-accent-fill"
          style={{ scaleY }}
        />
      </div>
      {children}
    </div>
  );
}
