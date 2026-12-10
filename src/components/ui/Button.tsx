import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-ink text-white hover:bg-ink/85",
  secondary: "bg-transparent text-ink ring-1 ring-ink/25 hover:bg-ink/5",
};

const BASE =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 text-base font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-45";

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
