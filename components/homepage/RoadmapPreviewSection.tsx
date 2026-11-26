import React from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  ArrowRight,
  ExternalLink,
  BookOpen,
  Code2,
  Database,
  Layers,
  Briefcase,
  Cpu,
  Lock,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";

const ROADMAP_STAGES = [
  {
    stageNumber: 1,
    title: "Programming Foundations",
    icon: Code2,
    status: "completed",
    progress: 100,
    estimatedHours: "40 hrs",
    topics: ["Language Syntax (C++ / Java / Python)", "Object-Oriented Programming (OOP)", "Memory & Pointers", "Time & Space Complexity"],
    description: "Solid foundational knowledge in core programming language constructs and algorithmic complexity.",
  },
  {
    stageNumber: 2,
    title: "Core Computer Science",
    icon: Cpu,
    status: "completed",
    progress: 100,
    estimatedHours: "55 hrs",
    topics: ["Operating Systems & Concurrency", "DBMS & SQL Query Optimization", "Computer Networks (TCP/IP, HTTP)", "System Fundamentals"],
    description: "Crucial theoretical fundamentals rigorously tested in campus placement technical rounds.",
  },
  {
    stageNumber: 3,
    title: "DSA & Problem Solving",
    icon: Layers,
    status: "in-progress",
    progress: 65,
    estimatedHours: "80 hrs",
    topics: ["Arrays, Stacks, Queues, Hashing", "Trees & Binary Search Trees", "Graph Algorithms (BFS/DFS/Dijkstra)", "Dynamic Programming & Recursion"],
    description: "Coding rounds and whiteboard problem-solving mastery with curated pattern-based preparation.",
  },
  {
    stageNumber: 4,
    title: "Development & Architecture",
    icon: Database,
    status: "in-progress",
    progress: 50,
    estimatedHours: "60 hrs",
    topics: ["REST APIs & Server Architecture", "Frontend Frameworks (React / Next.js)", "Database Modeling (Relational & NoSQL)", "Basic System Design Patterns"],
    description: "End-to-end development skills ensuring you can build and defend engineering systems.",
  },
  {
    stageNumber: 5,
    title: "Projects & Portfolio",
    icon: BookOpen,
    status: "available",
    progress: 25,
    estimatedHours: "50 hrs",
    topics: ["Full-Stack Capstone Project", "Clean GitHub Code & Architecture Docs", "Live Cloud Deployment", "Technical Project Presentation"],
    description: "High-impact portfolio projects that prove real-world engineering capability during interviews.",
  },
  {
    stageNumber: 6,
    title: "Placement & Interview Preparation",
    icon: Briefcase,
    status: "locked",
    progress: 0,
    estimatedHours: "35 hrs",
    topics: ["Quantitative & Logical Aptitude", "ATS Resume Crafting & Keyword Polish", "Behavioral & STAR Method Answers", "Mock Technical & HR Interviews"],
    description: "Final sprint polish covering aptitude filters, resume screening, and executive communication.",
  },
];

export function RoadmapPreviewSection(): React.JSX.Element {
  return (
    <section id="roadmap-preview" className="py-16 md:py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-accent-muted px-3 py-1 text-xs font-semibold text-accent mb-2">
              Structured Placement Path
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-text-darkest sm:text-4xl">
              Career Roadmap Preview
            </h2>
            <p className="mt-2 text-base text-text-secondary max-w-2xl">
              Explore the structured 6-stage Software Engineering placement path. Each stage features clear milestones, sub-topics, estimated hours, and curated learning resources.
            </p>
          </div>
          <div>
            <Link
              href="/roadmap"
              className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground shadow-sm hover:bg-accent-dark transition-colors"
            >
              <span>View Full Interactive Roadmap</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Roadmap Stages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ROADMAP_STAGES.map((stage) => {
            const Icon = stage.icon;
            const isCompleted = stage.status === "completed";
            const isInProgress = stage.status === "in-progress";
            const isLocked = stage.status === "locked";

            return (
              <div
                key={stage.stageNumber}
                className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <div>
                  {/* Top Bar */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`flex h-9 w-9 items-center justify-center rounded-lg font-bold text-xs ${
                          isCompleted
                            ? "bg-success-lightest text-success-foreground"
                            : isInProgress
                            ? "bg-accent-muted text-accent"
                            : isLocked
                            ? "bg-surface-muted text-text-muted"
                            : "bg-info-lightest text-info-foreground"
                        }`}
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="h-5 w-5 text-success" />
                        ) : isLocked ? (
                          <Lock className="h-4 w-4 text-text-muted" />
                        ) : (
                          `0${stage.stageNumber}`
                        )}
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                        Stage {stage.stageNumber}
                      </span>
                    </div>

                    {isCompleted && <Badge variant="success">Completed</Badge>}
                    {isInProgress && <Badge variant="accent">In Progress</Badge>}
                    {stage.status === "available" && <Badge variant="info">Next Up</Badge>}
                    {isLocked && <Badge variant="outline">Locked</Badge>}
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-base font-semibold text-text-darkest mb-1.5 flex items-center gap-2">
                    <Icon className="h-4 w-4 text-accent shrink-0" />
                    <span>{stage.title}</span>
                  </h3>
                  <p className="text-xs text-text-secondary leading-relaxed mb-4">
                    {stage.description}
                  </p>

                  {/* Topics List */}
                  <div className="rounded-xl bg-surface-secondary border border-border-light p-3 mb-4 space-y-1.5">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                      Key Topics Covered
                    </div>
                    {stage.topics.map((topic, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-1.5 text-xs text-text-primary"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-accent/60 shrink-0" />
                        <span className="truncate">{topic}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Progress & Hours */}
                <div className="pt-4 border-t border-border">
                  <div className="flex items-center justify-between text-xs text-text-secondary mb-1.5">
                    <span className="flex items-center gap-1 text-text-muted">
                      <Clock className="h-3.5 w-3.5" />
                      {stage.estimatedHours}
                    </span>
                    <span className="font-semibold text-text-primary">
                      {stage.progress}% Completed
                    </span>
                  </div>
                  <ProgressBar
                    value={stage.progress}
                    size="sm"
                    color={isCompleted ? "success" : isInProgress ? "accent" : "info"}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Learning Resources Note */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-xl border border-border bg-surface p-4 text-xs text-text-secondary">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-accent shrink-0" />
            <span>
              Each roadmap milestone provides integrated links to community resources, official documentation, and curated external guides like <strong>roadmap.sh</strong>.
            </span>
          </div>
          <a
            href="https://roadmap.sh"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-accent font-semibold hover:underline shrink-0"
          >
            <span>Explore roadmap.sh reference</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </section>
  );
}
