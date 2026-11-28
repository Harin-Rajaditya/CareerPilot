import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FocusArea } from "@/types";

interface FocusAreasProps {
  focusAreas: FocusArea[];
}

export function FocusAreas({ focusAreas }: FocusAreasProps): React.JSX.Element {
  if (!focusAreas || focusAreas.length === 0) {
    return (
      <section data-testid="focus-areas-empty" className="border-y border-border-hairline py-5">
        <p className="font-micro text-ink-muted">ANALYTICAL PRIORITIES</p>
        <h2 className="mt-1 font-display text-lg font-semibold text-ink-primary">Focus areas</h2>
        <p className="mt-1 text-xs leading-relaxed text-ink-secondary">No lagging areas were identified by the current deterministic focus rules.</p>
      </section>
    );
  }

  return (
    <section data-testid="focus-areas" className="space-y-3 border-y border-border-hairline py-5">
      <div>
        <p className="font-micro text-ink-muted">ANALYTICAL PRIORITIES</p>
        <h2 className="mt-1 font-display text-xl font-semibold text-ink-primary">Where to focus next</h2>
        <p className="mt-1 text-xs text-ink-secondary">Up to three current gaps, ordered by the existing focus-area engine.</p>
      </div>

      <div className="divide-y divide-border-hairline border-y border-border-hairline bg-surface">
        {focusAreas.map((area, index) => (
          <article key={area.id} data-testid={"focus-area-" + area.id} className="grid gap-3 px-3 py-4 sm:grid-cols-[40px_minmax(0,1fr)_auto] sm:items-center sm:gap-4 sm:px-4">
            <span className="font-display text-2xl font-semibold tabular-nums text-ink-muted">{String(index + 1).padStart(2, "0")}</span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="font-micro text-ink-muted">{area.category}</span>
                <span className="text-[11px] font-semibold text-accent-terracotta">{area.metricLabel}: {area.metricValue}</span>
              </div>
              <h3 className="mt-1 text-sm font-semibold text-ink-primary">{area.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-ink-secondary">{area.reason}</p>
            </div>
            <Link
              href={area.actionHref}
              className="inline-flex min-h-10 items-center gap-1.5 justify-self-start text-xs font-semibold text-ink-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary sm:min-h-8 sm:justify-self-end"
            >
              {area.suggestedAction}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true"/>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
