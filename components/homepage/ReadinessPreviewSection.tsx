import React from "react";
import Link from "next/link";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import { DIMENSION_MAX_POINTS } from "@/lib/readiness";

const DIMENSIONS = [
  { key: "skills", label: "Technical skill evidence" },
  { key: "roadmap", label: "Roadmap completion" },
  { key: "preparation", label: "Preparation task execution" },
  { key: "interview", label: "Interview and placement preparation" },
  { key: "consistency", label: "Preparation consistency" },
] as const;

export function ReadinessPreviewSection(): React.JSX.Element {
  return (
    <section className="border-y border-border-hairline bg-surface py-16 md:py-20">
      <div className="mx-auto grid max-w-[1120px] gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
        <div>
          <p className="font-micro text-accent-steel">Evidence before estimates</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
            Readiness you can understand.
          </h2>
          <p className="mt-4 text-sm leading-6 text-ink-secondary">
            The placement readiness view shows how recorded preparation contributes to the result and makes missing evidence visible.
          </p>
          <Link
            href="/readiness"
            className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent-steel hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-steel"
          >
            See the readiness model <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <div className="rounded-lg border border-border-hairline bg-surface">
          <div className="flex items-center gap-3 border-b border-border-hairline px-5 py-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-accent-sage-subtle text-accent-sage">
              <ShieldCheck aria-hidden="true" className="h-4 w-4" />
            </span>
            <div>
              <h3 className="text-sm font-semibold text-ink-primary">What contributes to readiness</h3>
              <p className="mt-0.5 text-xs text-ink-muted">Maximum contribution in the existing model</p>
            </div>
          </div>
          <dl className="divide-y divide-border-hairline px-5">
            {DIMENSIONS.map(({ key, label }) => (
              <div key={key} className="flex items-center justify-between gap-4 py-3.5">
                <dt className="flex items-center gap-2 text-sm text-ink-secondary">
                  <Check aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-accent-sage" />
                  {label}
                </dt>
                <dd className="shrink-0 font-mono text-sm font-medium tabular-nums text-ink-primary">
                  {DIMENSION_MAX_POINTS[key]} pts
                </dd>
              </div>
            ))}
          </dl>
          <div className="border-t border-border-hairline bg-surface-subtle px-5 py-4 text-xs leading-5 text-ink-secondary">
            A numeric score requires at least 60% evidence coverage. “Interview Ready” also depends on separate eligibility checks; a score alone does not grant that status.
          </div>
        </div>
      </div>
    </section>
  );
}
