import { EMOTION_THEMES, type EmotionType } from "@/lib/emotion-theme";

interface WeatherGlyphProps {
  emotion: EmotionType;
  className?: string;
}

// 감정을 날씨로 그린 선 아이콘. 모든 변형이 같은 선 굵기와 24px 격자를 쓴다.
const CLOUD = "M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z";

export default function WeatherGlyph({ emotion, className }: WeatherGlyphProps) {
  const { tone, glow } = EMOTION_THEMES[emotion];
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke={tone}
      strokeWidth={1.1}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      {emotion === "joy" && (
        <>
          <circle cx="12" cy="12" r="4" fill={glow} />
          <path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8" />
        </>
      )}
      {emotion === "calm" && (
        <>
          <circle cx="12" cy="8" r="3.5" fill={glow} />
          <path d="M3 14.5h18M6 18.5h12M9 22.5h6" />
        </>
      )}
      {emotion === "sad" && (
        <>
          <path d={CLOUD} transform="translate(1.2 -0.6) scale(.9)" fill={glow} />
          <path d="M8 19.5l-1 3M12.5 19.5l-1 3M17 19.5l-1 3" />
        </>
      )}
      {emotion === "anxious" && (
        <>
          <circle cx="12" cy="12" r="6.5" fill={glow} fillOpacity={0.55} stroke="none" />
          <path d="M2.5 8c2-2 4-2 6 0s4 2 6 0 4-2 6.5 0M2.5 13c2-2 4-2 6 0s4 2 6 0 4-2 6.5 0M2.5 18c2-2 4-2 6 0s4 2 6 0 4-2 6.5 0" />
        </>
      )}
      {emotion === "angry" && (
        <>
          <path d={CLOUD} transform="translate(1.2 -0.6) scale(.9)" fill={glow} />
          <path d="M13.5 13l-4 5.5h3L11 23l5-6.5h-3l1.5-3.5z" fill={tone} />
        </>
      )}
    </svg>
  );
}
