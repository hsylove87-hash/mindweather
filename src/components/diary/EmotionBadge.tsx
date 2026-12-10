import { EMOTION_THEMES, type EmotionType } from "@/lib/emotion-theme";
import WeatherGlyph from "@/components/diary/WeatherGlyph";

/** 감정 아이콘과 이름을 한 줄로 */
export default function EmotionBadge({ emotion }: { emotion: EmotionType }) {
  const theme = EMOTION_THEMES[emotion];
  return (
    <span
      className="inline-flex items-center gap-1.5 text-sm font-medium"
      style={{ color: theme.tone }}
    >
      <WeatherGlyph emotion={emotion} className="h-5 w-5" />
      {theme.label}
    </span>
  );
}
