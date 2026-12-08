import { ViewTransition } from "react";

/*
 * A template remounts on every navigation, so its ViewTransition plays the
 * exit of the old page and the entry of the new one (classes in globals.css).
 * `default="none"` keeps other transitions, like Suspense reveals, still.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div className="flex flex-1 flex-col">{children}</div>
    </ViewTransition>
  );
}
