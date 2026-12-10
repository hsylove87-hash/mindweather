import type { ReactNode } from "react";

export default function Alert({ children }: { children: ReactNode }) {
  return (
    <p role="alert" className="rounded-xl bg-[#f6d3c8] px-4 py-3 text-sm leading-relaxed text-[#6a2217]">
      {children}
    </p>
  );
}
