import React from "react";
import {
  Award,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Lock,
  Sparkles,
} from "lucide-react";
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
  // Format readable level title & colors
  let levelTitle = "Beginner";
  let levelBadgeBg = "bg-surface-secondary text-text-secondary border-border";
  let progressBarColor: "accent" | "success" | "warning" | "error" = "accent";
  let levelDescription = "Foundational preparation stage. Focus on core programming logic and data structures.";

  if (level === "interview-ready") {
    levelTitle = "Interview Ready Candidate";
    levelBadgeBg = "bg-success-lightest text-success border-success/30";
    progressBarColor = "success";
    levelDescription = "Placement benchmarks met across all 5 dimensions. Well-prepared for technical assessments and live interviews.";
  } else if (level === "advanced") {
    levelTitle = "Advanced Preparation";
    levelBadgeBg = "bg-accent-muted text-accent border-accent/30";
    progressBarColor = "accent";
    levelDescription = "Strong competency across key role domains. Ready to resolve final blockers and interview topics.";
  } else if (level === "intermediate") {
    levelTitle = "Intermediate Competency";
    levelBadgeBg = "bg-info-lightest text-info border-info/30";
    progressBarColor = "accent";
    levelDescription = "Solid foundational progress. Focus on system design, database schemas, and timed algorithmic practice.";
  }

  // Gate blocker alert when score >= 80 but level is clamped to Advanced
  const isGateBlocked = score >= 80 && !gate.isEligible;

  return (
    <div
      data-testid="readiness-hero"
      className="relative overflow-hidden rounded-3xl border border-border bg-surface p-6 sm:p-8 shadow-xs"
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        {/* Score & Tier Title */}
        <div className="space-y-3 max-w-xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              data-testid="readiness-level-badge"
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${levelBadgeBg}`}
            >
              <Award className="h-3.5 w-3.5" />
              <span>{levelTitle}</span>
            </span>

            {isProvisional && (
              <span className="rounded-full bg-warning-lightest border border-warning/30 px-2.5 py-0.5 text-[11px] font-semibold text-warning-foreground">
                Provisional Score
              </span>
            )}
          </div>

          <div className="flex items-baseline gap-2">
            <span
              data-testid="readiness-score-display"
              className="text-5xl sm:text-6xl font-black tracking-tight text-text-darkest"
            >
              {displayScore}
            </span>
            <span className="text-xl font-bold text-text-muted">/ 100</span>
          </div>

          <p className="text-sm text-text-secondary leading-relaxed">
            {levelDescription}
          </p>

          {isGateBlocked && (
            <div
              data-testid="gate-blocked-banner"
              className="mt-3 flex items-start gap-2.5 rounded-xl border border-warning/40 bg-warning-lightest/60 p-3 text-xs text-warning-foreground"
            >
              <Lock className="h-4 w-4 shrink-0 text-warning mt-0.5" />
              <div>
                <strong className="font-bold">Interview Ready Gate Active:</strong> Score is {displayScore} (80+ tier), but {gate.blockers.length} mandatory benchmark gate(s) remain unfulfilled. Display level is held at Advanced until all 5 gates pass.
              </div>
            </div>
          )}
        </div>

        {/* Visual Progress Scale */}
        <div className="w-full lg:max-w-md rounded-2xl border border-border bg-surface-secondary/50 p-5 space-y-4">
          <div className="flex items-center justify-between text-xs font-semibold text-text-secondary">
            <span>Overall Readiness Scale</span>
            <span className="text-text-primary font-bold">{Math.round(score)}%</span>
          </div>

          <ProgressBar
            value={score}
            size="lg"
            color={progressBarColor}
          />

          {/* Scale Markers */}
          <div className="grid grid-cols-4 text-center text-[11px] text-text-muted pt-1 border-t border-border-light">
            <div>
              <div className="font-bold text-text-secondary">0–39</div>
              <div>Beginner</div>
            </div>
            <div>
              <div className="font-bold text-text-secondary">40–59</div>
              <div>Intermediate</div>
            </div>
            <div>
              <div className="font-bold text-text-secondary">60–79</div>
              <div>Advanced</div>
            </div>
            <div className="text-success font-semibold">
              <div className="font-bold">80–100</div>
              <div>Ready*</div>
            </div>
          </div>
          <p className="text-[10px] text-text-muted text-center italic">
            *Interview Ready tier strictly requires satisfying all 5 gate criteria.
          </p>
        </div>
      </div>
    </div>
  );
}
