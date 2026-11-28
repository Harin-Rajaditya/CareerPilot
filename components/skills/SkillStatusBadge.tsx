import React from "react";
import { CheckCircle2, TrendingUp, AlertTriangle, AlertOctagon } from "lucide-react";
import { SkillGapStatus } from "@/types";

interface SkillStatusBadgeProps {
  status: SkillGapStatus;
  showIcon?: boolean;
  className?: string;
}

const STATUS_CONFIG: Record<SkillGapStatus, {
  label: string;
  style: string;
  Icon: React.ElementType;
}> = {
  strong: {
    label: "Strong",
    style: "bg-accent-sage-subtle text-accent-sage",
    Icon: CheckCircle2,
  },
  on_track: {
    label: "On track",
    style: "bg-accent-steel-subtle text-accent-steel",
    Icon: TrendingUp,
  },
  needs_improvement: {
    label: "Needs improvement",
    style: "bg-surface-subtle text-ink-secondary",
    Icon: AlertTriangle,
  },
  critical_gap: {
    label: "Critical gap",
    style: "bg-accent-terracotta/10 text-accent-terracotta",
    Icon: AlertOctagon,
  },
};

export function SkillStatusBadge({
  status,
  showIcon = true,
  className = "",
}: SkillStatusBadgeProps): React.JSX.Element {
  const config = STATUS_CONFIG[status];
  const Icon = config.Icon;

  return (
    <span className={"inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-semibold " + config.style + " " + className}>
      {showIcon && <Icon className="h-3 w-3" aria-hidden="true" />}
      {config.label}
    </span>
  );
}
