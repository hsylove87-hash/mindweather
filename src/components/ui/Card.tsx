import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

/** 일기 종이. 목록 카드가 아니라 글이 놓이는 면이라 그림자 없이 얇은 선만 쓴다. */
export default function Card({ children, className = "" }: CardProps) {
  return (
    <div className={`rounded-[10px] bg-paper p-6 ring-1 ring-line sm:p-8 ${className}`}>
      {children}
    </div>
  );
}
