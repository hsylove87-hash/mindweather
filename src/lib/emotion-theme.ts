import type { CSSProperties } from "react";

export type EmotionType = "joy" | "calm" | "sad" | "anxious" | "angry";

export interface EmotionTheme {
  type: EmotionType;
  label: string;
  /** 감정을 날씨로 읽은 이름 */
  weather: string;
  /** 결과 화면에서 감정을 한 줄로 설명하는 문장 */
  tagline: string;
  /** 하늘색: 화면 배경과 DB의 background_color로 저장되는 추천 배경 컬러 */
  hex: string;
  /** 하늘 위에서 읽히는 진한 글자/선 색 */
  tone: string;
  /** 아이콘 채움과 타임라인 점에 쓰는 중간 채도 색 */
  glow: string;
}

export const EMOTION_THEMES: Record<EmotionType, EmotionTheme> = {
  joy: {
    type: "joy",
    label: "기쁨",
    weather: "맑음",
    tagline: "구름 사이로 해가 든 하루",
    hex: "#fce7a8",
    tone: "#5a3c00",
    glow: "#f2b632",
  },
  calm: {
    type: "calm",
    label: "평온",
    weather: "잔잔함",
    tagline: "바람 없이 고요한 하루",
    hex: "#d3e8df",
    tone: "#1e4a3e",
    glow: "#6fb5a0",
  },
  sad: {
    type: "sad",
    label: "슬픔",
    weather: "비",
    tagline: "마음에 비가 내린 하루",
    hex: "#cfdceb",
    tone: "#243f5e",
    glow: "#6f96c4",
  },
  anxious: {
    type: "anxious",
    label: "불안",
    weather: "안개",
    tagline: "안개가 낀 듯 흐릿한 하루",
    hex: "#ddd9ee",
    tone: "#38336a",
    glow: "#8f85cc",
  },
  angry: {
    type: "angry",
    label: "분노",
    weather: "뇌우",
    tagline: "천둥이 울린 하루",
    hex: "#f6d3c8",
    tone: "#6a2217",
    glow: "#e0664c",
  },
};

export const DEFAULT_SKY = "#eef2f4";

/** 컴포넌트가 하늘 색을 CSS 변수(--sky, --tone, --glow)로 받아 쓰도록 하는 헬퍼 */
export function skyStyle(emotion?: EmotionType): CSSProperties {
  if (!emotion) return { backgroundColor: DEFAULT_SKY };
  const t = EMOTION_THEMES[emotion];
  return {
    backgroundColor: t.hex,
    ["--sky" as string]: t.hex,
    ["--tone" as string]: t.tone,
    ["--glow" as string]: t.glow,
  };
}
