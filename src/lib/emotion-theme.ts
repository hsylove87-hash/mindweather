export type EmotionType = "joy" | "calm" | "sad" | "anxious" | "angry";

export interface EmotionTheme {
  type: EmotionType;
  label: string;
  emoji: string;
  /** 화면 전체 배경 */
  page: string;
  /** 강조 카드 배경 */
  card: string;
  /** 칩/배지 */
  chip: string;
  /** 강조 텍스트 */
  text: string;
  /** 목록의 색상 점 */
  dot: string;
  /** 추천 배경 컬러 (표시용) */
  hex: string;
}

// Tailwind가 클래스를 정적으로 감지하도록 전체 클래스명을 그대로 작성
export const EMOTION_THEMES: Record<EmotionType, EmotionTheme> = {
  joy: {
    type: "joy",
    label: "기쁨",
    emoji: "☀️",
    page: "bg-amber-50",
    card: "bg-amber-100",
    chip: "bg-amber-200 text-amber-900",
    text: "text-amber-800",
    dot: "bg-amber-300",
    hex: "#fef3c7",
  },
  calm: {
    type: "calm",
    label: "평온",
    emoji: "🌿",
    page: "bg-emerald-50",
    card: "bg-emerald-100",
    chip: "bg-emerald-200 text-emerald-900",
    text: "text-emerald-800",
    dot: "bg-emerald-300",
    hex: "#d1fae5",
  },
  sad: {
    type: "sad",
    label: "슬픔",
    emoji: "🌧️",
    page: "bg-sky-50",
    card: "bg-sky-100",
    chip: "bg-sky-200 text-sky-900",
    text: "text-sky-800",
    dot: "bg-sky-300",
    hex: "#e0f2fe",
  },
  anxious: {
    type: "anxious",
    label: "불안",
    emoji: "🌫️",
    page: "bg-violet-50",
    card: "bg-violet-100",
    chip: "bg-violet-200 text-violet-900",
    text: "text-violet-800",
    dot: "bg-violet-300",
    hex: "#ede9fe",
  },
  angry: {
    type: "angry",
    label: "분노",
    emoji: "🔥",
    page: "bg-rose-50",
    card: "bg-rose-100",
    chip: "bg-rose-200 text-rose-900",
    text: "text-rose-800",
    dot: "bg-rose-300",
    hex: "#ffe4e6",
  },
};

export const DEFAULT_PAGE_BG = "bg-orange-50";
