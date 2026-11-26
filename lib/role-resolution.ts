/**
 * Canonical normalization and classification for career roles across CareerPilot.
 *
 * POLICY:
 * - Only explicitly approved Software Engineer / SDE aliases resolve to the primary Software Engineer templates.
 * - Specialized roles (e.g. Cloud Engineer, ML Engineer, Data Scientist, Frontend Developer, Backend Developer,
 *   Full Stack Developer, DevOps Engineer) resolve to the General Placement Foundation fallback.
 * - Broad substring matching (e.g. contains 'engineer', 'developer', 'stack', 'software') is strictly prohibited.
 */

export const APPROVED_SOFTWARE_ENGINEER_ALIASES = new Set<string>([
  "software-engineer",
  "software engineer",
  "software-development-engineer",
  "software development engineer",
  "software-development-engineer-sde",
  "software development engineer (sde)",
  "sde",
  "software-engineer-software-development-engineer",
  "software engineer / software development engineer",
]);

/**
 * Normalizes role identifiers and role names consistently:
 * lowercases, trims, and replaces non-alphanumeric character sequences with a single hyphen.
 */
export function normalizeRoleString(val?: string | null): string {
  return (val || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Checks if an individual string value matches the approved SDE alias set.
 */
export function isApprovedSoftwareEngineerAlias(val?: string | null): boolean {
  if (!val || !val.trim()) return false;
  const rawLower = val.toLowerCase().trim();
  const normalized = normalizeRoleString(val);
  return (
    APPROVED_SOFTWARE_ENGINEER_ALIASES.has(rawLower) ||
    APPROVED_SOFTWARE_ENGINEER_ALIASES.has(normalized)
  );
}

export type RoleClassification = {
  isSoftwareEngineer: boolean;
  displayRoleName: string;
};

/**
 * Classifies a role by inspecting roleId and/or roleName.
 *
 * INPUT HANDLING RULES:
 * 1. When neither is provided, defaults to SDE.
 * 2. When only one field is provided, classifies using that field.
 * 3. When both are provided, requires BOTH to independently match the approved SDE alias set.
 * 4. When either supplied field is unsupported or conflicts with the other, resolves to fallback.
 * 5. Preserves user's selected role name in the fallback result, preferring roleName and then roleId.
 */
export function classifyRole(
  roleId?: string | null,
  roleName?: string | null
): RoleClassification {
  const cleanId = roleId && roleId.trim() ? roleId.trim() : null;
  const cleanName = roleName && roleName.trim() ? roleName.trim() : null;

  // 1. Neither provided
  if (!cleanId && !cleanName) {
    return {
      isSoftwareEngineer: true,
      displayRoleName: "Software Development Engineer (SDE)",
    };
  }

  // Derive display role name preferring roleName, then roleId
  const displayRoleName = cleanName || cleanId || "Campus Placement Candidate";

  // 2. Only roleId provided
  if (cleanId && !cleanName) {
    const isSde = isApprovedSoftwareEngineerAlias(cleanId);
    return {
      isSoftwareEngineer: isSde,
      displayRoleName: isSde ? "Software Development Engineer (SDE)" : displayRoleName,
    };
  }

  // 3. Only roleName provided
  if (!cleanId && cleanName) {
    const isSde = isApprovedSoftwareEngineerAlias(cleanName);
    return {
      isSoftwareEngineer: isSde,
      displayRoleName: isSde ? "Software Development Engineer (SDE)" : displayRoleName,
    };
  }

  // 4. Both provided: Require BOTH to independently match
  const idMatches = isApprovedSoftwareEngineerAlias(cleanId);
  const nameMatches = isApprovedSoftwareEngineerAlias(cleanName);

  if (idMatches && nameMatches) {
    return {
      isSoftwareEngineer: true,
      displayRoleName: "Software Development Engineer (SDE)",
    };
  }

  // Unsupported or conflicting pair -> fallback with preserved display name
  return {
    isSoftwareEngineer: false,
    displayRoleName,
  };
}
