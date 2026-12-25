import { ViewTransition, type ReactNode } from "react";

/** Fades and lifts a page in when it is opened from a link. Use it in page.tsx files. */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
