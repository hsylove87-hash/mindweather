import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-rose-300 text-rose-950 hover:bg-rose-400 disabled:hover:bg-rose-300",
  secondary: "bg-white text-stone-700 ring-1 ring-stone-200 hover:bg-stone-50",
};

const BASE =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-6 text-base font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  fullWidth?: boolean;
}

export function Button({
  variant = "primary",
  fullWidth,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`${BASE} ${VARIANTS[variant]} ${fullWidth ? "w-full" : ""} ${className}`}
      {...props}
    />
  );
}

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  fullWidth?: boolean;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  fullWidth,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`${BASE} ${VARIANTS[variant]} ${fullWidth ? "w-full" : ""}`}
    >
      {children}
    </Link>
  );
}
