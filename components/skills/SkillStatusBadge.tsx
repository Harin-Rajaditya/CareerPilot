import React from "react";
import { CheckCircle2, TrendingUp, AlertTriangle, AlertOctagon } from "lucide-react";
import { SkillGapStatus } from "@/types";

interface SkillStatusBadgeProps {
  status: SkillGapStatus;
  showIcon?: boolean;
  className?: string;
}

export function SkillStatusBadge({
  status,
  showIcon = true,
  className = "",
}: SkillStatusBadgeProps): React.JSX.Element {
  switch (status) {
    case "strong":
      return (
        <span
          className={`inline-flex items-center gap-1.5 rounded-md bg-success-lightest px-2.5 py-0.5 text-xs font-semibold text-success border border-success/30 ${className}`}
        >
          {showIcon && <CheckCircle2 className="h-3.5 w-3.5" />}
          <span>Strong</span>
        </span>
      );

    case "on_track":
      return (
        <span
          className={`inline-flex items-center gap-1.5 rounded-md bg-info-lightest px-2.5 py-0.5 text-xs font-semibold text-info border border-info/30 ${className}`}
        >
          {showIcon && <TrendingUp className="h-3.5 w-3.5" />}
          <span>On Track</span>
        </span>
      );

    case "needs_improvement":
      return (
        <span
          className={`inline-flex items-center gap-1.5 rounded-md bg-warning-lightest px-2.5 py-0.5 text-xs font-semibold text-warning-foreground border border-warning/30 ${className}`}
        >
          {showIcon && <AlertTriangle className="h-3.5 w-3.5" />}
          <span>Needs Improvement</span>
        </span>
      );

    case "critical_gap":
      return (
        <span
          className={`inline-flex items-center gap-1.5 rounded-md bg-danger-lightest px-2.5 py-0.5 text-xs font-bold text-danger border border-danger/30 ${className}`}
        >
          {showIcon && <AlertOctagon className="h-3.5 w-3.5" />}
          <span>Critical Gap</span>
        </span>
      );
  }
}
