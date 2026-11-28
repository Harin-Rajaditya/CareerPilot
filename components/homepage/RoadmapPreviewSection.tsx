import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { SOFTWARE_ENGINEER_ROADMAP_TEMPLATE } from "@/data/roadmap-templates";

export function RoadmapPreviewSection(): React.JSX.Element {
  return (
    <section id="roadmap-preview" className="bg-canvas py-16 md:py-20">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="font-micro text-accent-steel">A sequence, not a content dump</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
              Build momentum one milestone at a time.
            </h2>
            <p className="mt-4 text-sm leading-6 text-ink-secondary">
              Roadmaps group preparation into stages. Each milestone can include prerequisites, topics and learning resources, so the path stays understandable as it grows.
            </p>
            <Link
              href="/onboarding"
              className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent-steel hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-steel"
            >
              Choose a role to see your roadmap <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>

          <div className="overflow-hidden rounded-lg border border-border-hairline bg-surface">
            <div className="flex flex-col gap-1 border-b border-border-hairline px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold text-ink-primary">
                <BookOpen aria-hidden="true" className="h-4 w-4 text-accent-steel" />
                Example roadmap structure
              </div>
              <span className="text-xs text-ink-muted">Software Development Engineer template</span>
            </div>
            <ol className="divide-y divide-border-hairline">
              {SOFTWARE_ENGINEER_ROADMAP_TEMPLATE.stages.map((stage) => (
                <li key={stage.id} className="grid grid-cols-[2.25rem_1fr_auto] items-start gap-3 px-5 py-4">
                  <span className="font-micro tabular-nums text-ink-muted">{String(stage.stageNumber).padStart(2, "0")}</span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-ink-primary">{stage.title}</h3>
                    <p className="mt-1 text-xs leading-5 text-ink-secondary">{stage.description}</p>
                  </div>
                  <span className="whitespace-nowrap text-xs text-ink-muted">{stage.nodes.length} milestones</span>
                </li>
              ))}
            </ol>
            <p className="border-t border-border-hairline bg-surface-subtle px-5 py-3 text-xs leading-5 text-ink-muted">
              This is a template preview, not student progress. Your workspace uses the role you select.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
