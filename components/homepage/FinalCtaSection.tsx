import React from "react";
import Link from "next/link";
import { ArrowRight, Compass, CheckCircle2 } from "lucide-react";

export function FinalCtaSection(): React.JSX.Element {
  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-border bg-gradient-to-b from-surface to-surface-secondary p-8 md:p-12 text-center shadow-sm">
          <div className="mx-auto max-w-2xl">
            <span className="inline-block rounded-full bg-accent-muted px-3 py-1 text-xs font-semibold text-accent mb-4">
              Zero Setup • 100% Free for Students
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-text-darkest sm:text-4xl">
              Ready to Accelerate Your Placement Preparation?
            </h2>
            <p className="mt-4 text-base text-text-secondary leading-relaxed">
              Create your student profile, pick your target career path, and start marking milestones today. Your entire preparation workspace stays saved right in your browser.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/onboarding"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-md bg-accent px-6 py-3 text-base font-semibold text-accent-foreground shadow-sm transition hover:bg-accent-dark active:scale-[0.98]"
              >
                <span>Start My Roadmap</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/roadmap"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-md border border-border bg-surface px-6 py-3 text-base font-semibold text-text-primary shadow-sm transition hover:bg-surface-secondary"
              >
                <Compass className="h-4 w-4 text-accent" />
                <span>Browse Roadmap Milestones</span>
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-text-muted">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-success" />
                No registration or password needed
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-success" />
                Private LocalStorage state
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-success" />
                Export your preparation records anytime
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
