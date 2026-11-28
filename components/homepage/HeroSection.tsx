import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckSquare, ShieldCheck, Target } from "lucide-react";
import { BrandSymbol } from "@/components/ui/BrandLogo";

const WORKSPACE_AREAS = [
  { icon: BookOpen, title: "Roadmap", description: "A role-aware sequence of learning milestones." },
  { icon: CheckSquare, title: "Preparation", description: "Tasks you can plan, track and revisit." },
  { icon: Target, title: "Readiness", description: "A score grounded in recorded evidence." },
];

export function HeroSection(): React.JSX.Element {
  return (
    <section className="border-b border-border-hairline bg-canvas">
      <div className="mx-auto grid max-w-[1120px] items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div>
          <div className="flex items-center gap-2">
            <BrandSymbol size={18} className="text-accent-steel" />
            <p className="font-micro text-accent-steel tracking-wide">
              PLAN YOUR CAREER, ONE STEP AT A TIME
            </p>
          </div>

          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-ink-primary sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
            CareerPilot
          </h1>

          <p className="mt-2 font-display text-xl font-semibold text-ink-secondary sm:text-2xl">
            Know what to work on next.
          </p>

          <p className="mt-4 max-w-xl text-base leading-7 text-ink-secondary">
            Plan your roadmap, build your skills, organize preparation tasks and understand your placement readiness in one focused workspace.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/onboarding"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-accent-terracotta px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-terracotta-hover"
            >
              Start My Roadmap <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#roadmap-preview"
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-border-hairline bg-surface px-5 py-3 text-sm font-semibold text-ink-primary transition-colors hover:bg-surface-subtle"
            >
              Explore Roadmaps
            </a>
          </div>

          <div className="mt-6 flex items-start gap-2 text-sm text-ink-muted">
            <ShieldCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-accent-sage" />
            <p>Your preparation state is stored in this browser. No account is required.</p>
          </div>
        </div>

        <div aria-label="CareerPilot workspace areas" className="overflow-hidden rounded-lg border border-border-hairline bg-surface shadow-xs">
          <div className="flex items-center justify-between border-b border-border-hairline px-5 py-4">
            <div>
              <p className="font-micro text-ink-muted">YOUR WORKSPACE</p>
              <p className="mt-1 text-sm font-semibold text-ink-primary">A plan you can act on</p>
            </div>
            <span className="rounded-full bg-surface-subtle px-2.5 py-1 text-xs font-medium text-ink-secondary">Workspace overview</span>
          </div>
          <div className="divide-y divide-border-hairline px-5">
            {WORKSPACE_AREAS.map(({ icon: Icon, title, description }, index) => (
              <div key={title} className="flex gap-4 py-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent-steel-subtle text-accent-steel">
                  <Icon aria-hidden="true" className="h-4 w-4" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-micro text-ink-muted">0{index + 1}</span>
                    <h2 className="text-sm font-semibold text-ink-primary">{title}</h2>
                  </div>
                  <p className="mt-1 text-sm leading-6 text-ink-secondary">{description}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="border-t border-border-hairline bg-surface-subtle px-5 py-3 text-xs leading-5 text-ink-muted">
            Personal scores and progress appear after you add your own preparation evidence.
          </p>
        </div>
      </div>
    </section>
  );
}
