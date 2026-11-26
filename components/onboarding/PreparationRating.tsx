import React from "react";
import { PreparationLevel, PreparationSelfAssessment } from "@/types";
import { cn } from "@/lib/utils";
import {
  Code2,
  Binary,
  Cpu,
  Layers,
  Briefcase,
  HelpCircle,
  MessageSquare,
  FileText,
  UserCheck,
} from "lucide-react";

type CategoryItem = {
  key: keyof PreparationSelfAssessment;
  label: string;
  description: string;
  icon: React.ElementType;
};

const CATEGORIES: CategoryItem[] = [
  {
    key: "programming",
    label: "Programming Foundations",
    description: "Core languages (C++, Java, Python), OOP principles, memory & pointers",
    icon: Code2,
  },
  {
    key: "dsa",
    label: "DSA & Problem Solving",
    description: "Arrays, Trees, Graphs, Dynamic Programming, LeetCode patterns",
    icon: Binary,
  },
  {
    key: "coreCS",
    label: "Core Computer Science",
    description: "Operating Systems, DBMS, SQL, Computer Networks",
    icon: Cpu,
  },
  {
    key: "development",
    label: "Development & Frameworks",
    description: "Frontend, Backend, REST APIs, databases, architecture",
    icon: Layers,
  },
  {
    key: "projects",
    label: "Projects & Portfolio",
    description: "Full-stack capstones, live deployments, clean GitHub repos",
    icon: Briefcase,
  },
  {
    key: "aptitude",
    label: "Aptitude & Reasoning",
    description: "Quantitative math, logical deduction, verbal ability",
    icon: HelpCircle,
  },
  {
    key: "communication",
    label: "Communication Skills",
    description: "Technical articulation, clarity, project presentation",
    icon: MessageSquare,
  },
  {
    key: "resume",
    label: "Resume & Profile",
    description: "ATS optimization, structured impact bullets, portfolio links",
    icon: FileText,
  },
  {
    key: "interview",
    label: "Interview Preparation",
    description: "Mock technical rounds, behavioral STAR stories, HR readiness",
    icon: UserCheck,
  },
];

const LEVELS: { value: PreparationLevel; label: string; desc: string }[] = [
  { value: "Beginner", label: "Beginner", desc: "Just starting" },
  { value: "Developing", label: "Developing", desc: "Basic concepts" },
  { value: "Intermediate", label: "Intermediate", desc: "Comfortable" },
  { value: "Advanced", label: "Advanced", desc: "Interview-ready" },
];

type PreparationRatingProps = {
  values: PreparationSelfAssessment;
  onChange: (key: keyof PreparationSelfAssessment, level: PreparationLevel) => void;
};

export function PreparationRating({
  values,
  onChange,
}: PreparationRatingProps): React.JSX.Element {
  return (
    <div className="space-y-4">
      {CATEGORIES.map((cat) => {
        const Icon = cat.icon;
        const currentLevel = values[cat.key];

        return (
          <div
            key={cat.key}
            className="rounded-xl border border-border bg-surface p-4 transition-all hover:border-border-muted"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-secondary text-accent border border-border shrink-0">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-text-darkest">
                    {cat.label}
                  </h4>
                  <p className="text-xs text-text-secondary leading-snug">
                    {cat.description}
                  </p>
                </div>
              </div>

              <div className="text-xs font-semibold text-accent sm:text-right shrink-0">
                Current: <span className="underline decoration-accent/40">{currentLevel}</span>
              </div>
            </div>

            {/* Segmented Selection Control */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
              {LEVELS.map((lvl) => {
                const isSelected = currentLevel === lvl.value;
                return (
                  <button
                    key={lvl.value}
                    type="button"
                    onClick={() => onChange(cat.key, lvl.value)}
                    className={cn(
                      "flex flex-col items-center justify-center rounded-lg border py-2 px-3 text-xs transition-all",
                      isSelected
                        ? "border-accent bg-accent text-accent-foreground font-semibold shadow-sm"
                        : "border-border bg-surface-secondary text-text-secondary hover:text-text-primary hover:bg-surface-tertiary"
                    )}
                  >
                    <span className="font-medium">{lvl.label}</span>
                    <span
                      className={cn(
                        "text-[10px]",
                        isSelected ? "text-accent-light" : "text-text-muted"
                      )}
                    >
                      {lvl.desc}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
