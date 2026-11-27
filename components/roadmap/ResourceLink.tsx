import React from "react";
import { ExternalLink, BookOpen, Code2, Globe } from "lucide-react";
import type { RoadmapResource } from "@/types";

interface ResourceLinkProps {
  resource: RoadmapResource;
}

export function ResourceLink({ resource }: ResourceLinkProps): React.JSX.Element {
  const Icon =
    resource.type === "documentation"
      ? BookOpen
      : resource.type === "practice"
        ? Code2
        : Globe;

  const typeStyle =
    resource.type === "documentation"
      ? "text-accent-steel"
      : resource.type === "practice"
        ? "text-accent-sage"
        : "text-ink-muted";

  return (
    <a
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-start justify-between gap-3 border-b border-border-hairline py-3 transition-colors hover:bg-surface-subtle/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-primary"
    >
      <div className="flex min-w-0 items-start gap-2.5">
        <Icon className={"mt-0.5 h-4 w-4 shrink-0 " + typeStyle} aria-hidden="true" />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="truncate text-xs font-semibold text-ink-primary underline-offset-4 group-hover:underline">
              {resource.title}
            </span>
            <span className={"font-micro " + typeStyle}>{resource.type}</span>
          </div>
          {resource.description && (
            <p className="mt-1 text-[11px] leading-relaxed text-ink-secondary">
              {resource.description}
            </p>
          )}
        </div>
      </div>
      <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-muted transition-colors group-hover:text-ink-primary" aria-hidden="true" />
    </a>
  );
}
