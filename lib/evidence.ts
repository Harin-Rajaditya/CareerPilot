import { EvidenceRecord, EvidenceType, EvidenceStatistics, DerivedSkill } from "@/types";

export const EVIDENCE_TYPE_CONFIG: Record<
  EvidenceType,
  {
    label: string;
    description: string;
    badgeTone: string;
    placeholderUrl: string;
    example: string;
  }
> = {
  github_repo: {
    label: "GitHub repository",
    description: "Public source repository demonstrating technical implementation",
    badgeTone: "text-accent-steel bg-accent-steel-subtle",
    placeholderUrl: "https://github.com/username/repository",
    example: "Distributed Rate Limiter in Go",
  },
  project: {
    label: "Project",
    description: "Personal, academic, or open-source software project",
    badgeTone: "text-accent-sage bg-accent-sage-subtle",
    placeholderUrl: "https://project-demo.example.com",
    example: "Full-Stack Career Roadmap System",
  },
  certificate: {
    label: "Certificate",
    description: "Course completion, industry credential, or verified workshop",
    badgeTone: "text-ink-primary bg-surface-subtle",
    placeholderUrl: "https://credential.net/certificate-id",
    example: "AWS Certified Cloud Practitioner",
  },
  document: {
    label: "Document or resource",
    description: "Design doc, technical report, published article, or notes",
    badgeTone: "text-ink-secondary bg-surface-subtle",
    placeholderUrl: "https://docs.example.com/system-design-doc",
    example: "System Architecture Proposal (RFC)",
  },
  assessment: {
    label: "Practical exercise",
    description: "Problem-solving submission, LeetCode profile, or test benchmark",
    badgeTone: "text-accent-terracotta bg-surface-subtle",
    placeholderUrl: "https://leetcode.com/username",
    example: "Solved 150+ DSA Topics with Analysis",
  },
  other: {
    label: "Other artifact",
    description: "Supplemental evidence supporting demonstrated competence",
    badgeTone: "text-ink-muted bg-surface-subtle",
    placeholderUrl: "https://example.com/reference",
    example: "Hackathon Finalist Showcase",
  },
};

/**
 * Validate external URL safety.
 * Only HTTP and HTTPS protocols are accepted.
 * Rejects javascript:, data:, vbscript:, file:, and malformed URIs.
 */
export function isValidSafeUrl(urlStr: string): boolean {
  if (!urlStr || typeof urlStr !== "string") return false;
  const trimmed = urlStr.trim();
  if (!trimmed) return false;

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Validate an evidence form payload.
 */
export function validateEvidenceForm(data: {
  title: string;
  type: string;
  url?: string;
  date?: string;
  skillIds: string[];
}): { isValid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  const trimmedTitle = data.title ? data.title.trim() : "";
  if (!trimmedTitle) {
    errors.title = "Evidence title is required.";
  } else if (trimmedTitle.length < 3) {
    errors.title = "Title must be at least 3 characters.";
  } else if (trimmedTitle.length > 120) {
    errors.title = "Title must not exceed 120 characters.";
  }

  const validTypes = Object.keys(EVIDENCE_TYPE_CONFIG);
  if (!data.type || !validTypes.includes(data.type)) {
    errors.type = "Please select a valid evidence category.";
  }

  if (data.url && data.url.trim().length > 0) {
    const trimmedUrl = data.url.trim();
    if (!isValidSafeUrl(trimmedUrl)) {
      errors.url = "Please enter a valid HTTP or HTTPS web link (e.g. https://github.com/...).";
    }
  }

  if (data.date && data.date.trim().length > 0) {
    const datePattern = /^\d{4}-\d{2}-\d{2}$/;
    if (!datePattern.test(data.date.trim())) {
      errors.date = "Date must follow YYYY-MM-DD format.";
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Calculate evidence coverage diagnostics across derived skills.
 * Note: Local-first transparency only — this does not artificially modify readiness scores.
 */
export function calculateEvidenceStatistics(
  skills: DerivedSkill[],
  evidence: EvidenceRecord[]
): EvidenceStatistics {
  const byType: Record<EvidenceType, number> = {
    github_repo: 0,
    project: 0,
    certificate: 0,
    document: 0,
    assessment: 0,
    other: 0,
  };

  const skillsWithEvidenceSet = new Set<string>();

  for (const item of evidence) {
    if (byType[item.type] !== undefined) {
      byType[item.type]++;
    }
    for (const sId of item.skillIds) {
      skillsWithEvidenceSet.add(sId);
    }
  }

  const totalSkills = skills.length;
  let skillsWithEvidenceCount = 0;

  for (const skill of skills) {
    if (skillsWithEvidenceSet.has(skill.id)) {
      skillsWithEvidenceCount++;
    }
  }

  const skillsWithoutEvidenceCount = Math.max(0, totalSkills - skillsWithEvidenceCount);

  return {
    totalCount: evidence.length,
    skillsWithEvidenceCount,
    skillsWithoutEvidenceCount,
    byType,
  };
}

/**
 * Generate a unique evidence identifier.
 */
export function generateEvidenceId(): string {
  return "ev-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7);
}
