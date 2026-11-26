import React from "react";
import Link from "next/link";
import { Target, ArrowRight, AlertCircle, Compass } from "lucide-react";
import { FocusArea } from "@/types";
import { Button } from "@/components/ui/Button";

interface FocusAreasProps {
  focusAreas: FocusArea[];
}

export function FocusAreas({
  focusAreas,
}: FocusAreasProps): React.JSX.Element {
  if (!focusAreas || focusAreas.length === 0) {
    return (
      <div className="rounded-3xl border border-border bg-surface p-6 shadow-xs">
        <div className="flex items-center gap-2 mb-2">
          <Target className="h-4 w-4 text-accent" />
          <h2 className="text-lg font-bold text-text-darkest">Focus Areas</h2>
        </div>
        <p className="text-xs text-text-muted">
          No lagging curriculum domains detected. All preparation milestones are advancing evenly.
        </p>
      </div>
    );
  }

  return (
    <div
      data-testid="focus-areas"
      className="rounded-3xl border border-border bg-surface p-6 shadow-xs space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-3 border-b border-border">
        <div className="flex items-center gap-2">
          <Compass className="h-4 w-4 text-accent" />
          <h2 className="text-lg font-bold text-text-darkest">
            Uneven & Lagging Progress Focus Areas
          </h2>
        </div>
        <span className="text-[11px] font-semibold text-text-muted">
          Analytical Balance Observations
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {focusAreas.map((area) => (
          <div
            key={area.id}
            className="flex flex-col justify-between p-4 rounded-2xl border border-border bg-surface hover:border-accent/40 transition-colors shadow-2xs space-y-3"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="rounded-md bg-surface-secondary px-2 py-0.5 text-[10px] font-bold text-text-muted uppercase">
                  {area.category}
                </span>
                <span className="text-xs font-extrabold text-accent">
                  {area.metricValue}
                </span>
              </div>

              <h3 className="text-sm font-bold text-text-darkest leading-snug">
                {area.title}
              </h3>

              <p className="text-xs text-text-secondary leading-relaxed mt-2">
                {area.reason}
              </p>
            </div>

            <div className="pt-3 border-t border-border-light flex items-center justify-between">
              <span className="text-[11px] text-text-muted">
                {area.metricLabel}: <strong className="text-text-darkest">{area.metricValue}</strong>
              </span>

              <Link href={area.actionHref}>
                <Button variant="ghost" size="sm" className="h-7 text-xs gap-1 text-accent hover:text-accent-hover p-0">
                  <span>{area.suggestedAction}</span>
                  <ArrowRight className="h-3 w-3" />
                </Button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
