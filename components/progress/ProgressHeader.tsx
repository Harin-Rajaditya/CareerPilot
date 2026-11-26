import React from "react";
import Link from "next/link";
import { TrendingUp, Sparkles, ArrowRight, ShieldCheck, Clock } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface ProgressHeaderProps {
  targetRole: string;
  isProvisional: boolean;
  dataCoverage: number;
  calculatedAt?: string;
}

export function ProgressHeader({
  targetRole,
  isProvisional,
  dataCoverage,
  calculatedAt,
}: ProgressHeaderProps): React.JSX.Element {
  const formattedDate = calculatedAt
    ? new Date(calculatedAt).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "Today";

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between pb-6 border-b border-border">
      <div>
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-muted px-3 py-0.5 text-xs font-bold text-accent">
            <TrendingUp className="h-3.5 w-3.5" />
            <span>Progress Intelligence v1.0</span>
          </span>

          {isProvisional && (
            <span className="inline-flex items-center gap-1 rounded-full bg-warning-lightest border border-warning/30 px-2.5 py-0.5 text-xs font-semibold text-warning-foreground">
              Provisional ({dataCoverage}% data)
            </span>
          )}

          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-text-muted">
            <Clock className="h-3 w-3" />
            Updated {formattedDate}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-text-darkest">
          Preparation Progress & Analytics
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          Track preparation velocity and curriculum coverage for{" "}
          <span className="font-semibold text-text-darkest">{targetRole}</span>.
        </p>
      </div>

      <div className="flex items-center gap-2.5">
        <Link href="/readiness">
          <Button variant="outline" size="sm" className="gap-1.5 text-xs">
            <ShieldCheck className="h-4 w-4 text-accent" />
            <span>View Placement Readiness</span>
          </Button>
        </Link>
        <Link href="/roadmap">
          <Button variant="primary" size="sm" className="gap-1.5 text-xs">
            <span>Continue Roadmap</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
