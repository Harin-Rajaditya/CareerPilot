import React from "react";
import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { BrandLogo } from "@/components/ui/BrandLogo";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-border-hairline bg-surface/90 backdrop-blur-xs sticky top-0 z-30">
        <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="flex items-center focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink-primary rounded py-1"
            aria-label="CareerPilot Home"
          >
            <BrandLogo size="md" />
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="inline-flex min-h-9 items-center justify-center rounded-md border border-border-hairline bg-surface px-3 py-1.5 text-xs font-semibold text-ink-primary transition-colors hover:bg-surface-subtle"
            >
              Open Workspace
            </Link>
          </div>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
