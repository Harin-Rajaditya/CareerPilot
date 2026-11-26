import React from "react";
import {
  Compass,
  CheckSquare,
  AlertCircle,
  Award,
  ArrowRight,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import Link from "next/link";

const VALUE_PROPS = [
  {
    icon: Compass,
    title: "Personalized Career Roadmap",
    tagline: "Tailored to your target role",
    description:
      "Follow a structured sequence of milestones tailored for Software Engineers, Full Stack Developers, Data Analysts, or Cloud DevOps. Clear prerequisite paths keep your study focused.",
    highlight: "Role-specific milestones",
    linkText: "Explore roadmap stages",
    href: "/roadmap",
  },
  {
    icon: CheckSquare,
    title: "Preparation & Task Tracking",
    tagline: "Organize daily preparation",
    description:
      "Break down heavy preparation into actionable daily goals across DSA, CS theory, aptitude, and portfolio projects. Track status, priority, and deadlines with zero clutter.",
    highlight: "Daily consistency engine",
    linkText: "View task workspace",
    href: "/tasks",
  },
  {
    icon: AlertCircle,
    title: "Skill-Gap Visibility",
    tagline: "Know where you are weak before interviewers do",
    description:
      "Avoid blind spots in technical interviews. CareerPilot detects low-progress areas across 7 placement pillars and prioritizes high-impact revision before campus drives.",
    highlight: "Weighted gap analysis",
    linkText: "Inspect skill tracking",
    href: "/skills",
  },
  {
    icon: Award,
    title: "Placement Readiness Score",
    tagline: "Objective benchmark out of 100",
    description:
      "Understand your readiness level (Beginner, Developing, Advanced, Interview-Ready) calculated through a deterministic weighted model across core hiring dimensions.",
    highlight: "Objective hiring indicator",
    linkText: "Check readiness metrics",
    href: "/readiness",
  },
];

export function ProductValueSection(): React.JSX.Element {
  return (
    <section className="py-16 md:py-24 border-y border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-accent-muted px-3 py-1 text-xs font-semibold text-accent">
            <Zap className="h-3.5 w-3.5" />
            Built for Complete Placement Preparedness
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-text-darkest sm:text-4xl">
            Why Students Succeed with CareerPilot
          </h2>
          <p className="mt-3 text-base text-text-secondary leading-relaxed">
            Unlike generic learning roadmaps that only tell you what to learn, CareerPilot tracks what you have finished, exposes what you are weak at, and tells you if you are truly ready.
          </p>
        </div>

        {/* 4 Core Value Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {VALUE_PROPS.map((prop, idx) => {
            const Icon = prop.icon;
            return (
              <Card key={idx} hover className="flex flex-col justify-between p-6">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-muted text-accent mb-5">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-accent mb-1">
                    {prop.tagline}
                  </div>
                  <CardTitle className="text-lg mb-2">{prop.title}</CardTitle>
                  <CardDescription className="text-sm">
                    {prop.description}
                  </CardDescription>
                </div>

                <div className="mt-6 pt-4 border-t border-border flex items-center justify-between">
                  <span className="text-xs font-medium text-text-muted">
                    {prop.highlight}
                  </span>
                  <Link
                    href={prop.href}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:text-accent-dark transition-colors"
                  >
                    <span>View</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Guarantees row */}
        <div className="mt-12 rounded-xl bg-surface-secondary border border-border p-6 flex flex-col md:flex-row items-center justify-around gap-6 text-center md:text-left">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-6 w-6 text-success shrink-0" />
            <div>
              <div className="text-sm font-semibold text-text-primary">
                Privacy First & Local Storage
              </div>
              <div className="text-xs text-text-secondary">
                Your preparation data stays securely in your browser. No third-party tracking.
              </div>
            </div>
          </div>
          <div className="h-8 w-px bg-border hidden md:block" />
          <div className="flex items-center gap-3">
            <Zap className="h-6 w-6 text-accent shrink-0" />
            <div>
              <div className="text-sm font-semibold text-text-primary">
                Deterministic Scoring
              </div>
              <div className="text-xs text-text-secondary">
                Pure weighted algorithms based on tangible progress, not unpredictable AI estimates.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
