import React from "react";
import {
  Code2,
  Map,
  CheckSquare,
  Users2,
  Flame,
  Info,
  AlertCircle,
} from "lucide-react";
import { ReadinessDimensionScore, ReadinessDimensionKey } from "@/types";
import { ProgressBar } from "@/components/ui/ProgressBar";

interface ReadinessBreakdownProps {
  dimensions: Record<ReadinessDimensionKey, ReadinessDimensionScore>;
}

const DIMENSION_CONFIG: Record<
  ReadinessDimensionKey,
  {
    title: string;
    description: string;
    icon: React.ElementType;
    detailsLabel: string;
  }
> = {
  skills: {
    title: "Skill Competency",
    description: "Evaluates proficiency across 7 weighted technical categories with critical gap penalties.",
    icon: Code2,
    detailsLabel: "Programming (10%), DSA (20%), Core CS (15%), Dev (15%), DB (10%), Eng (15%), Projects (15%)",
  },
  roadmap: {
    title: "Roadmap Coverage",
    description: "Evaluates node completion across 6 structured preparation stages.",
    icon: Map,
    detailsLabel: "Stages 1–6 weighted (10%, 15%, 20%, 20%, 20%, 15%)",
  },
  preparation: {
    title: "Preparation Execution",
    description: "Measures 30-day task completion (75%) and on-time completion reliability (25%).",
    icon: CheckSquare,
    detailsLabel: "Rolling 30-day window across technical & project task categories",
  },
  interview: {
    title: "Interview & Application",
    description: "Evaluates behavioral/placement skills (70%) and interview preparation tasks (30%).",
    icon: Users2,
    detailsLabel: "Aptitude, Communication, Resume, and Mock Interview competencies",
  },
  consistency: {
    title: "Consistency & Routine",
    description: "Measures active calendar days in 28-day window (70%) and 7-day streak maintenance (30%).",
    icon: Flame,
    detailsLabel: "Rolling 28 days (max 14 active days) + current preparation streak (max 7)",
  },
};

export function ReadinessBreakdown({
  dimensions,
}: ReadinessBreakdownProps): React.JSX.Element {
  const dimensionKeys: ReadinessDimensionKey[] = [
    "skills",
    "roadmap",
    "preparation",
    "interview",
    "consistency",
  ];

  return (
    <div className="space-y-4" data-testid="readiness-breakdown">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-text-darkest">
            Five-Dimension Breakdown
          </h2>
          <p className="text-xs text-text-secondary mt-0.5">
            Deterministic formula: R = Skills (40) + Roadmap (20) + Preparation (15) + Interview (15) + Consistency (10)
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {dimensionKeys.map((key) => {
          const dim = dimensions[key];
          const config = DIMENSION_CONFIG[key];
          const Icon = config.icon;

          const isAvailable = dim.isAvailable;
          const percentage = dim.percentage;

          return (
            <div
              key={key}
              data-testid={`dimension-card-${key}`}
              className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 shadow-xs transition-shadow hover:shadow-sm"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-muted text-accent">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-text-darkest">
                        {config.title}
                      </h3>
                      <div className="text-[11px] text-text-muted">
                        Weight: {dim.maxPoints} points
                      </div>
                    </div>
                  </div>

                  {isAvailable ? (
                    <div className="text-right">
                      <div className="text-lg font-extrabold text-text-darkest">
                        {dim.score}{" "}
                        <span className="text-xs font-semibold text-text-muted">
                          / {dim.maxPoints}
                        </span>
                      </div>
                      <div className="text-[11px] font-semibold text-accent">
                        {Math.round(percentage)}%
                      </div>
                    </div>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-warning-lightest border border-warning/30 px-2 py-0.5 text-[10px] font-semibold text-warning-foreground">
                      <AlertCircle className="h-3 w-3" />
                      Unavailable
                    </span>
                  )}
                </div>

                <p className="text-xs text-text-secondary leading-relaxed mb-4">
                  {config.description}
                </p>
              </div>

              <div className="space-y-3 pt-3 border-t border-border-light">
                <ProgressBar
                  value={isAvailable ? percentage : 0}
                  size="sm"
                  color={percentage >= 75 ? "success" : percentage >= 50 ? "accent" : "warning"}
                />

                <div className="flex items-center justify-between text-[11px] text-text-muted">
                  <span className="truncate max-w-[200px]" title={dim.details || config.detailsLabel}>
                    {isAvailable ? (dim.details || config.detailsLabel) : "No activity evidence recorded yet"}
                  </span>
                  <span className={`font-semibold shrink-0 ml-1 ${isAvailable ? "text-text-secondary" : "text-warning-foreground"}`}>
                    {isAvailable ? `${dim.score}/${dim.maxPoints} pts` : `Unavailable (${dim.maxPoints} pts excluded)`}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
