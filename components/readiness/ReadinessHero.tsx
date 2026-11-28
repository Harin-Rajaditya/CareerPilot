import React from "react";
import { Award, Lock, ShieldCheck } from "lucide-react";
import { ReadinessLevel, ReadinessGateResult } from "@/types";
import { ProgressBar } from "@/components/ui/ProgressBar";

interface ReadinessHeroProps {
  score: number;
  displayScore: number;
  level: ReadinessLevel;
  isProvisional: boolean;
  gate: ReadinessGateResult;
}

export function ReadinessHero({
  score,
  displayScore,
  level,
  isProvisional,
  gate,
}: ReadinessHeroProps): React.JSX.Element {
  const levelTitle =
    level === "interview-ready" ? "Interview ready" :
    level === "advanced" ? "Advanced preparation" :
    level === "intermediate" ? "Intermediate competency" : "Beginner";

  const levelTone =
    level === "interview-ready" ? "text-accent-sage" :
    level === "advanced" ? "text-accent-steel" : "text-ink-secondary";

  const progressBarColor: "accent" | "success" | "warning" | "error" =
    level === "interview-ready" ? "success" :
    level === "beginner" ? "warning" : "accent";

  const isGateBlocked = score >= 80 && !gate.isEligible;

  return (
    <section
      data-testid="readiness-hero"
      className="border-y border-border-hairline bg-surface px-6 py-6 sm:px-8 sm:py-8"
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(300px,420px)] lg:items-center">
        <div className="min-w-0">
          <p className="font-micro text-ink-muted">OVERALL PLACEMENT READINESS</p>
          <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span
              data-testid="readiness-score-display"
              className="font-display text-6xl font-semibold tracking-[-0.055em] tabular-nums text-ink-primary sm:text-7xl"
            >
              {displayScore.toFixed(1)}
            </span>
            <span className="text-lg font-medium text-ink-muted">/ 100</span>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span
              data-testid="readiness-level-badge"
              className={"inline-flex items-center gap-1.5 rounded-md border border-border-hairline bg-surface-subtle px-2.5 py-1 text-xs font-semibold " + levelTone}
            >
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              {levelTitle}
            </span>
            {isProvisional && (
              <span className="rounded-md bg-surface-subtle px-2.5 py-1 text-[11px] font-semibold text-ink-secondary">
                Provisional score
              </span>
            )}
            {level === "interview-ready" && gate.isEligible && (
              <span className="inline-flex items-center gap-1 rounded-md bg-accent-sage-subtle px-2.5 py-1 text-[11px] font-semibold text-accent-sage">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                All gates passed
              </span>
            )}
          </div>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-secondary">
            {level === "interview-ready"
              ? "Your score and all mandatory eligibility conditions meet the Interview Ready standard."
              : level === "advanced"
                ? "Strong preparation across key areas. Resolve the remaining gaps and eligibility conditions before treating this as interview-ready."
                : level === "intermediate"
                  ? "Foundational progress is taking shape. Focus on closing skill gaps and building consistent preparation evidence."
                  : "This is an early preparation stage. Establish role-specific skills, roadmap progress and a consistent study routine."}
          </p>

          {isGateBlocked && (
            <div
              data-testid="gate-blocked-banner"
              className="mt-4 flex items-start gap-2.5 border-l-2 border-accent-terracotta bg-accent-terracotta/10 px-3 py-2.5 text-xs leading-relaxed text-ink-primary"
            >
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-accent-terracotta" aria-hidden="true" />
              <span>
                <strong className="font-semibold">Interview Ready is still blocked.</strong>{" "}
                Your score is in the 80+ tier, but {gate.blockers.length} mandatory gate condition{gate.blockers.length === 1 ? "" : "s"} remain unmet. The displayed level stays Advanced until all five pass.
              </span>
            </div>
          )}
        </div>

        <div className="border-t border-border-hairline pt-5 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-micro text-ink-muted">READINESS SCALE</p>
              <p className="mt-1 text-sm font-semibold text-ink-primary">Current position</p>
            </div>
            <p className="font-display text-2xl font-semibold tabular-nums text-ink-primary">{Math.round(score)}%</p>
          </div>
          <div className="mt-3">
            <ProgressBar value={score} size="lg" color={progressBarColor} />
          </div>
          <div className="mt-4 grid grid-cols-4 gap-2 border-t border-border-hairline pt-3 text-center text-[10px]">
            <div>
              <p className="font-semibold tabular-nums text-ink-primary">0–39</p>
              <p className="mt-0.5 text-ink-muted">Beginner</p>
            </div>
            <div>
              <p className="font-semibold tabular-nums text-ink-primary">40–59</p>
              <p className="mt-0.5 text-ink-muted">Intermediate</p>
            </div>
            <div>
              <p className="font-semibold tabular-nums text-ink-primary">60–79</p>
              <p className="mt-0.5 text-ink-muted">Advanced</p>
            </div>
            <div>
              <p className="font-semibold tabular-nums text-accent-sage">80–100</p>
              <p className="mt-0.5 text-ink-muted">Ready*</p>
            </div>
          </div>
          <p className="mt-2 text-[10px] leading-relaxed text-ink-muted">
            *The Interview Ready tier also requires all five eligibility gates.
          </p>
        </div>
      </div>
    </section>
  );
}
