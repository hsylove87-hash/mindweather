import Link from "next/link";
import type { ReactNode } from "react";

interface PageHeaderProps {
  backHref: string;
  backLabel: string;
  children?: ReactNode;
}

export default function PageHeader({ backHref, backLabel, children }: PageHeaderProps) {
  return (
    <header className="mb-8 flex items-center justify-between gap-4 text-sm text-ink-soft md:mb-12">
      <Link
        href={backHref}
        className="-ml-2 inline-flex min-h-11 items-center gap-1 rounded-lg px-2 hover:text-ink"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M15 5l-7 7 7 7" />
        </svg>
        {backLabel}
      </Link>
      {children}
    </header>
  );
}
