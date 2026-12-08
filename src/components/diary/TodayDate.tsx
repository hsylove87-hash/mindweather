"use client";

import { useSyncExternalStore } from "react";
import { formatTodayKo } from "@/lib/date";

const subscribe = () => () => {};

// 서버 프리렌더 시점에는 날짜를 확정할 수 없으므로 클라이언트에서만 계산
export default function TodayDate({ className }: { className?: string }) {
  const text = useSyncExternalStore(subscribe, () => formatTodayKo(), () => "");
  return (
    <p className={`min-h-5 ${className ?? ""}`} suppressHydrationWarning>
      {text}
    </p>
  );
}
