"use client";

import { useInView } from "motion/react";
import { useTheme } from "next-themes";
import { useEffect, useRef } from "react";
import { site } from "@/content/site";

const EMBED_URL = "https://app.cal.com/embed/embed.js";
const NAMESPACE = "booking";

type CalFunction = {
  (...args: unknown[]): void;
  loaded?: boolean;
  ns?: Record<string, CalFunction>;
  q?: unknown[];
};

declare global {
  interface Window {
    Cal?: CalFunction;
  }
}

/** Cal.com's loader: it queues calls until the embed script has arrived. */
function loadCal(): CalFunction {
  if (window.Cal) return window.Cal;

  const queue = (target: CalFunction, args: unknown[]) =>
    (target.q ??= []).push(args);

  const cal: CalFunction = (...args) => {
    if (!cal.loaded) {
      cal.ns = {};
      cal.q ??= [];
      const script = document.createElement("script");
      script.src = EMBED_URL;
      document.head.appendChild(script);
      cal.loaded = true;
    }
    if (args[0] === "init" && typeof args[1] === "string") {
      const api: CalFunction = (...apiArgs) => void queue(api, apiArgs);
      api.q = [];
      cal.ns![args[1]] ??= api;
      queue(cal.ns![args[1]], args);
      queue(cal, ["initNamespace", args[1]]);
      return;
    }
    queue(cal, args);
  };
  window.Cal = cal;
  return cal;
}

/** The booking calendar. Its script is only loaded when the reader gets near it. */
export function BookingCalendar() {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: "500px" });
  const started = useRef(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    if (!near || !resolvedTheme) return;
    const cal = loadCal();
    if (!started.current) {
      started.current = true;
      cal("init", NAMESPACE, { origin: "https://app.cal.com" });
      cal.ns![NAMESPACE]("inline", {
        elementOrSelector: ref.current,
        calLink: site.calLink,
        config: { layout: "month_view", theme: resolvedTheme },
      });
    }
    cal.ns![NAMESPACE]("ui", { theme: resolvedTheme, layout: "month_view" });
  }, [near, resolvedTheme]);

  return <div ref={ref} className="min-h-[36rem] w-full overflow-hidden" />;
}
