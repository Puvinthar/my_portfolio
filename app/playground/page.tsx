import type { Metadata } from "next";
import { TransitionLink } from "@/components/layout/transition-link";

// Temporary, unlinked and noindex: exists only to exercise the route-change wipe.
export const metadata: Metadata = {
  title: "Transition test",
  robots: { index: false, follow: false },
};

export default function PlaygroundPage() {
  return (
    <section
      aria-labelledby="playground-heading"
      className="flex min-h-svh flex-col justify-center px-gutter pt-nav"
    >
      <div className="mx-auto w-full max-w-7xl">
        <h1
          id="playground-heading"
          className="font-display text-3xl font-semibold tracking-tight text-fg"
        >
          Page-transition test
        </h1>
        <p className="mt-6 max-w-prose text-fg-muted">
          This page exists only to exercise the route-change wipe.
        </p>
        <p className="mt-8">
          <TransitionLink
            href="/"
            className="text-accent underline underline-offset-4 hover:text-highlight"
          >
            Back to the homepage
          </TransitionLink>
        </p>
      </div>
    </section>
  );
}
