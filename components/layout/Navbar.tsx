"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ChevronDown } from "lucide-react";
import { NAV_ITEMS, isRouteActive } from "./nav-config";
import { MobileNavSheet } from "./MobileNavSheet";
import { cn } from "@/lib/utils";

export function Navbar(): React.JSX.Element {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const detailsRef = useRef<HTMLDetailsElement>(null);

  const closeDropdown = () => {
    if (detailsRef.current) {
      detailsRef.current.removeAttribute("open");
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border-hairline bg-surface print:hidden">
      <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between px-4 sm:px-6">
        {/* Brand */}
        <Link
          href="/dashboard"
          className="flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink-primary rounded py-1"
          aria-label="CareerPilot Dashboard"
        >
          <span className="font-display font-bold text-lg tracking-tight text-ink-primary">C.</span>
          <span className="font-display font-bold text-base tracking-tight text-ink-primary">CareerPilot</span>
        </Link>

        {/* Desktop Navigation Links (>= 768px) */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-1.5 h-full" aria-label="Main Navigation">
          {NAV_ITEMS.map((item) => {
            const active = isRouteActive(pathname, item.href);

            if (item.children && item.children.length > 0) {
              return (
                <div key={item.href} className="relative flex items-center h-full">
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={cn(
                      "inline-flex items-center h-14 px-2.5 lg:px-3 text-sm font-medium transition-colors border-b-2",
                      active
                        ? "text-ink-primary border-ink-primary font-semibold"
                        : "text-ink-secondary border-transparent hover:text-ink-primary hover:border-border-hairline"
                    )}
                  >
                    {item.label}
                  </Link>

                  <details ref={detailsRef} className="relative inline-flex items-center">
                    <summary
                      className="flex h-6 w-5 items-center justify-center rounded cursor-pointer text-ink-muted hover:text-ink-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink-primary list-none"
                      aria-label="Progress section options"
                    >
                      <ChevronDown className="h-3.5 w-3.5" />
                    </summary>
                    <div className="absolute right-0 top-full mt-1 w-44 rounded-md border border-border-hairline bg-surface p-1 shadow-md z-50">
                      {item.children.map((child) => {
                        const childActive = pathname === child.href;
                        return (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={closeDropdown}
                            aria-current={childActive ? "page" : undefined}
                            className={cn(
                              "block px-3 py-1.5 text-xs font-medium rounded transition-colors",
                              childActive
                                ? "bg-surface-subtle text-ink-primary font-semibold"
                                : "text-ink-secondary hover:text-ink-primary hover:bg-surface-subtle"
                            )}
                          >
                            {child.label}
                          </Link>
                        );
                      })}
                    </div>
                  </details>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex items-center h-14 px-2.5 lg:px-3 text-sm font-medium transition-colors border-b-2",
                  active
                    ? "text-ink-primary border-ink-primary font-semibold"
                    : "text-ink-secondary border-transparent hover:text-ink-primary hover:border-border-hairline"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Hamburger Trigger (< 768px) */}
        <div className="flex md:hidden items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-haspopup="dialog"
            aria-expanded={mobileMenuOpen}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md text-ink-secondary hover:text-ink-primary hover:bg-surface-subtle transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink-primary cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile Navigation Native Dialog Sheet */}
      <MobileNavSheet isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </header>
  );
}
