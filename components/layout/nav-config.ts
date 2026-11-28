export interface NavSubItem {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavSubItem[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Roadmap", href: "/roadmap" },
  { label: "Tasks", href: "/tasks" },
  { label: "Skills", href: "/skills" },
  { label: "Evidence", href: "/evidence" },
  { label: "Readiness", href: "/readiness" },
  {
    label: "Progress",
    href: "/progress",
    children: [
      { label: "Progress Overview", href: "/progress" },
      { label: "Achievements", href: "/achievements" },
    ],
  },
  { label: "Profile", href: "/profile" },
];

/**
 * Segment-aware active route checking.
 * - Exact match or nested prefix match.
 * - Special case: /achievements activates Progress parent.
 */
export function isRouteActive(currentPath: string, href: string): boolean {
  if (currentPath === href) return true;
  if (currentPath.startsWith(href + "/")) return true;
  if (href === "/progress" && (currentPath === "/achievements" || currentPath.startsWith("/achievements/"))) {
    return true;
  }
  return false;
}
