"use client";

import { useTheme } from "next-themes";
import type { MouseEvent } from "react";
import { flushSync } from "react-dom";
import { MoonIcon, SunIcon } from "./icons";

/** Switches between light and dark. The new theme grows as a circle from the button. */
export function ThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme();

  const switchTheme = (event: MouseEvent<HTMLButtonElement>) => {
    const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Older browsers and reduced motion get an instant change.
    if (!document.startViewTransition || reduceMotion) {
      setTheme(nextTheme);
      return;
    }

    // Start at the middle of the button and reach the farthest screen corner.
    const button = event.currentTarget.getBoundingClientRect();
    const x = button.left + button.width / 2;
    const y = button.top + button.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    // Read by the theme-reveal animation in globals.css.
    const root = document.documentElement;
    const { style } = root;
    style.setProperty("--reveal-center", `${x}px ${y}px`);
    style.setProperty("--reveal-radius", `${radius}px`);

    // Keeps these styles away from the page change animations.
    root.dataset.themeSwitching = "";
    const transition = document.startViewTransition(() =>
      flushSync(() => setTheme(nextTheme)),
    );
    // A second click during the animation skips it, which is not an error.
    transition.ready.catch(() => {});
    transition.finished.finally(() => delete root.dataset.themeSwitching);
  };

  return (
    <button
      type="button"
      onClick={switchTheme}
      aria-label="Switch between light and dark theme"
      title="Switch theme"
      className="grid size-10 place-items-center rounded-full text-muted transition hover:bg-border hover:text-foreground motion-safe:hover:rotate-12 motion-safe:active:scale-90"
    >
      {/* CSS picks the icon, so it is right before React loads. */}
      <span className="dark:hidden">
        <MoonIcon />
      </span>
      <span className="hidden dark:block">
        <SunIcon />
      </span>
    </button>
  );
}
