import React from "react";
import Link from "next/link";
import { ArrowRight, Map } from "lucide-react";

export function FinalCtaSection(): React.JSX.Element {
  return (
    <section className="bg-canvas py-16 md:py-20">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="flex flex-col gap-7 border-y border-border-hairline py-8 md:flex-row md:items-center md:justify-between md:py-10">
          <div className="max-w-2xl">
            <p className="font-micro text-accent-steel">Start with your own goal</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
              Make preparation feel more manageable.
            </h2>
            <p className="mt-3 text-sm leading-6 text-ink-secondary">
              Choose a target role, build a roadmap and record the work you complete. Your workspace is saved locally in this browser.
            </p>
          </div>
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            <Link
              href="/onboarding"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-accent-terracotta px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-terracotta-hover"
            >
              Start with onboarding <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link
              href="/roadmap"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md border border-border-hairline bg-surface px-5 py-3 text-sm font-semibold text-ink-primary transition-colors hover:bg-surface-subtle"
            >
              <Map aria-hidden="true" className="h-4 w-4 text-accent-steel" />
              Browse the roadmap
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
