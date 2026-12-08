import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-3xl bg-white/80 p-5 shadow-sm ring-1 ring-black/5 backdrop-blur sm:p-7 ${className}`}
    >
      {children}
    </div>
  );
}
