const WEEK = ["일", "월", "화", "수", "목", "금", "토"];

export function formatTodayKo(now = new Date()): string {
  return `${now.getFullYear()}년 ${now.getMonth() + 1}월 ${now.getDate()}일 ${WEEK[now.getDay()]}요일`;
}

/** ISO 시각을 한국 시간 기준 "12월 7일"로 표시 (서버/클라이언트 결과 동일) */
export function formatShortDate(iso: string): string {
  return new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    month: "long",
    day: "numeric",
  }).format(new Date(iso));
}

export function formatFullDate(iso: string): string {
  return new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
  }).format(new Date(iso));
}

export interface KstParts {
  year: number;
  month: number;
  day: number;
  weekday: string;
  /** yyyy-m-d (한국 시간 기준 날짜 비교용) */
  key: string;
}

/** 한국 시간 기준 날짜 구성요소 (서버/클라이언트 결과 동일) */
export function kstParts(date: string | Date): KstParts {
  const parts = new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    weekday: "short",
  }).formatToParts(new Date(date));
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const year = Number(get("year"));
  const month = Number(get("month"));
  const day = Number(get("day"));
  return { year, month, day, weekday: get("weekday"), key: `${year}-${month}-${day}` };
}