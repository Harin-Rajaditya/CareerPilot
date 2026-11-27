import React from "react";
import Link from "next/link";
import { Compass, ExternalLink, Heart } from "lucide-react";

export function Footer(): React.JSX.Element {
  return (
    <footer className="border-t border-border-hairline bg-surface text-ink-secondary print:hidden">
      <div className="mx-auto max-w-[1120px] px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-steel text-white">
                <Compass className="h-4 w-4" />
              </div>
              <span className="text-lg font-bold tracking-tight text-ink-primary">
                Career<span className="text-accent-steel">Pilot</span>
              </span>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-ink-secondary">
              Student Career Roadmap and Placement Readiness Tracking System.
              Plan your placement journey, follow structured milestone paths, track daily preparation, and know exactly when you are interview-ready.
            </p>
            <div className="text-xs text-ink-muted">
              Built as a browser-first, local-first preparation workspace for engineering students.
            </div>
          </div>

          {/* Product Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-ink-primary">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/dashboard" className="transition hover:text-ink-primary">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/roadmap" className="transition hover:text-ink-primary">
                  Career Roadmap
                </Link>
              </li>
              <li>
                <Link href="/tasks" className="transition hover:text-ink-primary">
                  Preparation Tasks
                </Link>
              </li>
              <li>
                <Link href="/skills" className="transition hover:text-ink-primary">
                  Skill Gap Tracker
                </Link>
              </li>
              <li>
                <Link href="/readiness" className="transition hover:text-ink-primary">
                  Readiness Score
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources / Compliance */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-ink-primary">
              Resources & Learning
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/onboarding" className="transition hover:text-ink-primary">
                  Setup Placement Goal
                </Link>
              </li>
              <li>
                <a
                  href="https://roadmap.sh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition hover:text-ink-primary"
                >
                  <span>roadmap.sh (External)</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <span className="text-xs text-ink-muted">
                  Zero backend requirement • LocalStorage-first
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border-hairline pt-6 text-xs text-ink-muted sm:flex-row">
          <div>
            &copy; {new Date().getFullYear()} CareerPilot. All rights reserved.
          </div>
          <div className="flex items-center gap-1">
            <span>Designed for ambitious students preparing for campus placements</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
