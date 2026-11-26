import React from "react";
import { ExternalLink, BookOpen, Code2, Globe } from "lucide-react";
import { RoadmapResource } from "@/types";

interface ResourceLinkProps {
  resource: RoadmapResource;
}

export function ResourceLink({ resource }: ResourceLinkProps): React.JSX.Element {
  const getIcon = () => {
    switch (resource.type) {
      case "documentation":
        return <BookOpen className="h-3.5 w-3.5 text-info" />;
      case "practice":
        return <Code2 className="h-3.5 w-3.5 text-accent" />;
      case "external":
      default:
        return <Globe className="h-3.5 w-3.5 text-text-secondary" />;
    }
  };

  const getBadgeStyle = () => {
    switch (resource.type) {
      case "documentation":
        return "bg-info-lightest text-info-foreground border-info/20";
      case "practice":
        return "bg-accent-muted text-accent border-accent/20";
      case "external":
      default:
        return "bg-surface-muted text-text-secondary border-border";
    }
  };

  return (
    <a
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-start justify-between gap-3 rounded-xl border border-border bg-surface p-3 transition-all duration-150 hover:border-accent/40 hover:bg-surface-secondary hover:shadow-xs"
    >
      <div className="flex items-start gap-2.5 min-w-0">
        <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-surface-secondary group-hover:bg-white border border-border-light">
          {getIcon()}
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-text-primary group-hover:text-accent transition-colors truncate">
              {resource.title}
            </span>
            <span
              className={`inline-flex items-center rounded-md px-1.5 py-0.5 text-[10px] font-medium border uppercase tracking-wider ${getBadgeStyle()}`}
            >
              {resource.type}
            </span>
          </div>
          {resource.description && (
            <p className="mt-0.5 text-[11px] text-text-secondary leading-normal line-clamp-2">
              {resource.description}
            </p>
          )}
        </div>
      </div>
      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent" />
    </a>
  );
}
