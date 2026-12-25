"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { site } from "@/content/site";
import { ButtonLink } from "./button-link";
import { MenuIcon } from "./icons";
import { ThemeSwitch } from "./theme-switch";

const links = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/#services" },
  { label: "Reviews", href: "/#reviews" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header
      className="site-header sticky top-0 z-40 bg-background/85 backdrop-blur-lg"
      onKeyDown={(event) => event.key === "Escape" && close()}
    >
      <div className="page-width flex h-18 items-center justify-between gap-4">
        <Link
          href="/"
          onClick={close}
          className="text-lg font-bold tracking-tight whitespace-nowrap transition-colors hover:text-accent"
        >
          {site.name}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {links.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="rounded-full px-4 py-2 font-medium text-muted transition-colors hover:bg-border/60 hover:text-foreground"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <ThemeSwitch />
          <span className="hidden sm:block">
            <ButtonLink href="/#contact" look="primary" small>
              Contact me
            </ButtonLink>
          </span>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Menu"
            onClick={() => setOpen(!open)}
            className="grid size-10 place-items-center rounded-full transition-colors hover:bg-border md:hidden"
          >
            <MenuIcon open={open} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            className="absolute inset-x-0 top-full overflow-hidden border-b border-border bg-background shadow-xl shadow-black/10 md:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <ul className="page-width pt-2 pb-6">
              {[...links, { label: "Contact me", href: "/#contact" }].map(
                ({ label, href }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={close}
                      className="display block py-3 text-2xl"
                    >
                      {label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
