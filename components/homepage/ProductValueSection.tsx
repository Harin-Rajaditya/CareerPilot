import React from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, CheckSquare, ShieldCheck, Target } from "lucide-react";

const WORKSPACES = [
  {
    index: "01",
    icon: BookOpen,
    title: "Follow a structured roadmap",
    description: "Work through milestones with clear prerequisites and links to learning resources.",
    href: "/roadmap",
    label: "Explore roadmap",
  },
  {
    index: "02",
    icon: CheckSquare,
    title: "Turn preparation into tasks",
    description: "Break a broad goal into specific work, then keep its status and due date in view.",
    href: "/tasks",
    label: "Open tasks",
  },
  {
    index: "03",
    icon: Target,
    title: "See recorded skill evidence",
    description: "Assess competencies against your selected role and keep notes beside each assessment.",
    href: "/skills",
    label: "View skills",
  },
  {
    index: "04",
    icon: ShieldCheck,
    title: "Understand readiness",
    description: "Review the evidence behind your score, its coverage and any conditions still unmet.",
    href: "/readiness",
    label: "Read about readiness",
  },
];

export function ProductValueSection(): React.JSX.Element {
  return (
    <section id="how-it-works" className="border-b border-border-hairline bg-surface py-16 md:py-20">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-micro text-accent-steel">One preparation system</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
            Make the next step easier to see.
          </h2>
          <p className="mt-4 text-base leading-7 text-ink-secondary">
            CareerPilot connects the plan, the work and the evidence so you can decide what deserves your attention next.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-10 md:grid-cols-2">
          {WORKSPACES.map(({ index, icon: Icon, title, description, href, label }) => (
            <article key={index} className="border-t border-border-hairline py-6">
              <div className="flex items-start gap-4">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent-steel-subtle text-accent-steel">
                  <Icon aria-hidden="true" className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-micro text-ink-muted">{index}</p>
                  <h3 className="mt-1 text-base font-semibold text-ink-primary">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-ink-secondary">{description}</p>
                  <Link href={href} className="mt-4 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-accent-steel hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-steel">
                    {label}<ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-4 border-t border-border-hairline pt-5 text-sm leading-6 text-ink-muted">
          Your records stay in this browser and can be exported from the report workspace. CareerPilot provides preparation guidance; it does not guarantee placement.
        </p>
      </div>
    </section>
  );
}
