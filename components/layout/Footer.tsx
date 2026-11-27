import React from "react";
import Link from "next/link";
import { ExternalLink } from "lucide-react";

export function Footer(): React.JSX.Element {
  return (
    <footer className="border-t border-border-hairline bg-surface text-ink-secondary print:hidden">
      <div className="mx-auto max-w-[1120px] px-4 py-10 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand & Manifesto Column */}
          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-1.5 font-display font-bold text-ink-primary">
              <span className="text-base tracking-tight">C.</span>
              <span className="text-base tracking-tight">CareerPilot</span>
            </div>
            <p className="max-w-md text-xs sm:text-sm text-ink-secondary leading-relaxed">
              Student Career Roadmap and Placement Readiness Tracking System.
              Plan your placement journey, follow structured milestone paths, track daily preparation, and know exactly when you are interview-ready.
            </p>
            <div className="text-xs text-ink-muted">
              Browser-first, LocalStorage-first engineering workspace.
            </div>
          </div>

          {/* Navigation Column */}
          <div className="space-y-3">
            <h4 className="font-micro text-[11px] uppercase tracking-wider text-ink-muted">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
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
              <li>
                <Link href="/progress" className="transition hover:text-ink-primary">
                  Preparation Progress
                </Link>
              </li>
              <li>
                <Link href="/profile" className="transition hover:text-ink-primary">
                  Student Profile
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources & Management Column */}
          <div className="space-y-3">
            <h4 className="font-micro text-[11px] uppercase tracking-wider text-ink-muted">
              Resources & Setup
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link href="/onboarding" className="transition hover:text-ink-primary">
                  Setup Placement Goal
                </Link>
              </li>
              <li>
                <Link href="/report" className="transition hover:text-ink-primary">
                  Readiness Dossier Report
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
                  <ExternalLink className="h-3 w-3 text-ink-muted" />
                </a>
              </li>
              <li>
                <span className="text-ink-muted text-xs">
                  Zero backend requirement • Pure LocalStorage
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 border-t border-border-hairline pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
          <div>
            &copy; {new Date().getFullYear()} CareerPilot. All rights reserved.
          </div>
          <div>
            Designed for engineering students preparing for technical placements.
          </div>
        </div>
      </div>
    </footer>
  );
}
