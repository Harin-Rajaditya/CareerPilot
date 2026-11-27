"use client";

import React, { useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { NAV_ITEMS, isRouteActive } from "./nav-config";
import { cn } from "@/lib/utils";

interface MobileNavSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function MobileNavSheet({ isOpen, onClose }: MobileNavSheetProps): React.JSX.Element {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  const handleClose = useCallback(() => {
    document.body.style.overflow = "";
    onClose();
  }, [onClose]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      handleClose();
    }
  };

  // Keyboard focus trap & cycle handler
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDialogElement>) => {
    if (e.key !== "Tab") return;

    const dialog = dialogRef.current;
    if (!dialog) return;

    const focusableElements = Array.from(
      dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
    ).filter(
      (el) =>
        !el.hasAttribute("disabled") &&
        el.getAttribute("aria-hidden") !== "true" &&
        el.tabIndex >= 0 &&
        el.offsetParent !== null // ensure visible
    );

    if (focusableElements.length === 0) {
      e.preventDefault();
      return;
    }

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (e.shiftKey) {
      // Shift + Tab: if on first element or outside, cycle to last
      if (document.activeElement === firstElement || !dialog.contains(document.activeElement)) {
        e.preventDefault();
        lastElement.focus();
      }
    } else {
      // Tab: if on last element or outside, cycle to first
      if (document.activeElement === lastElement || !dialog.contains(document.activeElement)) {
        e.preventDefault();
        firstElement.focus();
      }
    }
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
        document.body.style.overflow = "hidden";

        // Initial focus inside the dialog (close button or first interactive element)
        const closeBtn = dialog.querySelector<HTMLElement>('button[aria-label="Close navigation menu"]');
        if (closeBtn) {
          closeBtn.focus();
        }
      }
    } else {
      if (dialog.open) {
        dialog.close();
      }
      document.body.style.overflow = "";
    }
  }, [isOpen]);

  // Clean up body overflow when unmounted
  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      onClose={handleClose}
      onClick={handleBackdropClick}
      onKeyDown={handleKeyDown}
      aria-labelledby="mobile-nav-title"
      className="fixed inset-y-0 right-0 z-50 m-0 ml-auto h-full min-h-dvh w-[320px] max-w-[calc(100vw-24px)] border-0 border-l border-border-hairline bg-surface p-0 text-ink-primary shadow-xl outline-none backdrop:bg-black/30 backdrop:backdrop-blur-[2px] transition-transform duration-200 motion-reduce:transition-none"
    >
      <div className="flex h-full flex-col">
        {/* Header */}
        <div className="flex h-14 items-center justify-between border-b border-border-hairline px-5">
          <div className="flex items-center gap-1.5">
            <span className="font-display font-bold text-base tracking-tight text-ink-primary">C.</span>
            <span id="mobile-nav-title" className="font-display font-bold text-sm tracking-tight text-ink-primary">
              Navigation
            </span>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-md text-ink-secondary hover:text-ink-primary hover:bg-surface-subtle transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink-primary cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation list */}
        <nav className="flex-1 overflow-y-auto px-4 py-5" aria-label="Mobile Navigation">
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(pathname, item.href);

              if (item.children && item.children.length > 0) {
                return (
                  <li key={item.href} className="space-y-1 pt-1">
                    <Link
                      href={item.href}
                      onClick={handleClose}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between px-3 py-2.5 text-base font-medium rounded-md transition-colors",
                        active
                          ? "bg-surface-subtle text-ink-primary font-semibold"
                          : "text-ink-secondary hover:text-ink-primary hover:bg-surface-subtle"
                      )}
                    >
                      <span>{item.label}</span>
                      {active && <span className="h-1.5 w-1.5 rounded-full bg-ink-primary" />}
                    </Link>
                    <ul className="pl-4 space-y-1">
                      {item.children.map((child) => {
                        const childActive = pathname === child.href;
                        return (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={handleClose}
                              aria-current={childActive ? "page" : undefined}
                              className={cn(
                                "flex items-center justify-between px-3 py-2 text-sm rounded-md transition-colors",
                                childActive
                                  ? "text-ink-primary font-semibold bg-surface-subtle"
                                  : "text-ink-muted hover:text-ink-primary hover:bg-surface-subtle"
                              )}
                            >
                              <span>{child.label}</span>
                              {childActive && <span className="h-1.5 w-1.5 rounded-full bg-ink-primary" />}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </li>
                );
              }

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={handleClose}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between px-3 py-2.5 text-base font-medium rounded-md transition-colors",
                      active
                        ? "bg-surface-subtle text-ink-primary font-semibold"
                        : "text-ink-secondary hover:text-ink-primary hover:bg-surface-subtle"
                    )}
                  >
                    <span>{item.label}</span>
                    {active && <span className="h-1.5 w-1.5 rounded-full bg-ink-primary" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </dialog>
  );
}
